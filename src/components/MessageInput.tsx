import { useState, useRef, useEffect, KeyboardEvent, ChangeEvent } from 'react';
import { formatFileSize } from '../utils/helpers';
import { QuoteDraft, SelectedImage } from '../types';

interface MessageInputProps {
  onSendMessage: (payload: { content: string; kind: 'text' | 'image'; image?: SelectedImage }) => void;
  disabled?: boolean;
  activeQuote: QuoteDraft | null;
  onCancelReply: () => void;
  pendingImage: SelectedImage | null;
  onPendingImageChange: (image: SelectedImage | null) => void;
}

const EMOJI_LIST = ['😀','😁','😂','🤣','😃','😄','😅','😉','😊','😋','😍','😘','😜','🤗','🤔','😎','🤩','🥳','😭','😡','👍','👎','👏','🙏','🔥','💯','✨','🎉','❤️','💡'];

export default function MessageInput({
  onSendMessage,
  disabled = false,
  activeQuote,
  onCancelReply,
  pendingImage,
  onPendingImageChange,
}: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [imageError, setImageError] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previousImageUrl = useRef<string | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (showEmojiPicker) {
        const target = e.target as HTMLElement;
        if (!target.closest('#emoji-picker') && !target.closest('#emoji-button')) {
          setShowEmojiPicker(false);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showEmojiPicker]);

  useEffect(() => {
    if (!pendingImage && previousImageUrl.current) {
      URL.revokeObjectURL(previousImageUrl.current);
      previousImageUrl.current = null;
    }
    if (pendingImage?.url) {
      if (previousImageUrl.current && previousImageUrl.current !== pendingImage.url) {
        URL.revokeObjectURL(previousImageUrl.current);
      }
      previousImageUrl.current = pendingImage.url;
    }
  }, [pendingImage]);

  const handleSend = () => {
    if (disabled) return;
    const trimmed = message.trim();
    const hasImage = !!pendingImage;
    if (!trimmed && !hasImage) return;

    if (hasImage && pendingImage) {
      onSendMessage({ content: trimmed, kind: 'image', image: pendingImage });
    } else {
      onSendMessage({ content: trimmed, kind: 'text' });
    }
    setMessage('');
    setShowEmojiPicker(false);
    setImageError('');
    onPendingImageChange(null);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmojiClick = (emoji: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const nextValue = message.slice(0, start) + emoji + message.slice(end);
    setMessage(nextValue);
    requestAnimationFrame(() => {
      const pos = start + emoji.length;
      textarea.selectionStart = pos;
      textarea.selectionEnd = pos;
      textarea.focus();
    });
    setShowEmojiPicker(false);
  };

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageError('Please select an image file.');
      onPendingImageChange(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError('Image must be 5MB or smaller.');
      onPendingImageChange(null);
      return;
    }

    const url = URL.createObjectURL(file);
    const imageMeta: SelectedImage = {
      url,
      fileName: file.name,
      mimeType: file.type,
      sizeBytes: file.size,
      file,
    };

    const img = new Image();
    img.onload = () => {
      onPendingImageChange({ ...imageMeta, width: img.width, height: img.height });
    };
    img.onerror = () => {
      onPendingImageChange(imageMeta);
    };
    img.src = url;
    setImageError('');
    e.target.value = '';
  };

  const handleRemoveImage = () => {
    if (pendingImage?.url) {
      URL.revokeObjectURL(pendingImage.url);
    }
    onPendingImageChange(null);
    setImageError('');
  };

  const canSend = !disabled && ((message.trim().length > 0) || !!pendingImage);

  return (
    <div className="p-4 border-t border-gray-200 bg-white">
      {activeQuote && (
        <div className="flex items-start justify-between bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 mb-3">
          <div className="flex-1">
            <p className="text-xs font-semibold text-blue-700">Replying to {activeQuote.senderName}</p>
            <div className="text-xs text-blue-600 truncate flex items-center gap-2">
              {activeQuote.kind === 'image' ? (
                <>
                  <span className="text-lg">🖼️</span>
                  {activeQuote.previewImageUrl && (
                    <img
                      src={activeQuote.previewImageUrl}
                      alt="Quoted"
                      className="w-8 h-8 rounded object-cover border"
                    />
                  )}
                  <span className="truncate">{activeQuote.previewText || 'Image'}</span>
                </>
              ) : (
                <span className="truncate">{activeQuote.previewText}</span>
              )}
            </div>
          </div>
          <button
            onClick={onCancelReply}
            className="text-blue-600 hover:text-blue-800 text-xs font-semibold"
          >
            Cancel
          </button>
        </div>
      )}

      {pendingImage && (
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 mb-3">
          <img
            src={pendingImage.url}
            alt={pendingImage.fileName}
            className="w-14 h-14 object-cover rounded-lg border"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">{pendingImage.fileName}</p>
            <p className="text-xs text-gray-500">
              {formatFileSize(pendingImage.sizeBytes)}
              {pendingImage.width && pendingImage.height ? ` · ${pendingImage.width}x${pendingImage.height}` : ''}
            </p>
          </div>
          <button
            onClick={handleRemoveImage}
            className="text-gray-500 hover:text-red-600 text-sm font-semibold"
          >
            Remove
          </button>
        </div>
      )}

      {imageError && (
        <p className="text-xs text-red-600 mb-2">{imageError}</p>
      )}

      <div className="flex items-end gap-3">
        <div className="flex items-center gap-2">
          <button
            id="emoji-button"
            onClick={() => setShowEmojiPicker((v) => !v)}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
            title="Emoji"
          >
            <span className="text-xl">😊</span>
          </button>
          <button
            onClick={triggerFilePicker}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
            title="Attach image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </button>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleImageSelect}
          />
        </div>
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            disabled={disabled}
            rows={1}
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed max-h-32"
            style={{ minHeight: '48px' }}
          />
          {showEmojiPicker && (
            <div
              id="emoji-picker"
              className="absolute bottom-14 left-0 z-20 bg-white border border-gray-200 rounded-xl shadow-lg p-2 grid grid-cols-6 gap-1 w-56"
            >
              {EMOJI_LIST.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleEmojiClick(emoji)}
                  className="text-xl hover:bg-gray-100 rounded"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={handleSend}
          disabled={!canSend}
          className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          title="Send message"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-2 text-center">
        Press Enter to send, Shift+Enter for new line
      </p>
    </div>
  );
}
