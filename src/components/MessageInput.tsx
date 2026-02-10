import { useState, KeyboardEvent, useRef, useEffect } from 'react';
import { Message, MessageImage, MessageQuote, Conversation } from '../types';
import { truncateText } from '../utils/helpers';

interface MessageInputProps {
  onSendMessage: (content: string, image?: MessageImage, quote?: MessageQuote) => void;
  disabled?: boolean;
  messages?: Message[];
  conversation?: Conversation | null;
}

const EMOJI_LIST = [
  '😀', '😃', '😄', '😁', '😅', '😂',
  '🤣', '😊', '😇', '🙂', '😉', '😍',
  '🥰', '😘', '😗', '😙', '😚', '☺️',
  '😋', '😛', '😜', '🤪', '😝', '🤑',
  '👍', '👎', '👏', '🙌', '🤝', '🙏'
];

export default function MessageInput({ onSendMessage, disabled = false, messages = [], conversation }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [pendingImage, setPendingImage] = useState<{
    file: File;
    previewUrl: string;
    image: MessageImage;
  } | null>(null);
  const [activeQuote, setActiveQuote] = useState<{
    message: Message;
    senderName: string;
  } | null>(null);
  const [imageError, setImageError] = useState<string>('');
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEmojiPicker]);

  // Set up quote from parent if needed (exposed via ref or callback)
  useEffect(() => {
    const handleReplyEvent = (event: CustomEvent) => {
      const { message, senderName } = event.detail;
      setActiveQuote({ message, senderName });
      textareaRef.current?.focus();
    };

    window.addEventListener('reply-to-message' as any, handleReplyEvent);
    return () => {
      window.removeEventListener('reply-to-message' as any, handleReplyEvent);
    };
  }, []);

  const handleSend = () => {
    const trimmed = message.trim();
    
    if (pendingImage) {
      // Sending image with optional caption
      onSendMessage(
        trimmed, // caption (can be empty)
        pendingImage.image,
        activeQuote ? {
          messageId: activeQuote.message.id,
          senderId: activeQuote.message.senderId,
          kind: activeQuote.message.kind || 'text',
          previewText: activeQuote.message.kind === 'image'
            ? activeQuote.message.content
            : truncateText(activeQuote.message.content, 100),
          previewImageUrl: activeQuote.message.image?.url,
        } : undefined
      );
      
      // Clean up
      URL.revokeObjectURL(pendingImage.previewUrl);
      setPendingImage(null);
      setMessage('');
      setActiveQuote(null);
      setImageError('');
    } else if (trimmed && !disabled) {
      // Sending text message
      onSendMessage(
        trimmed,
        undefined,
        activeQuote ? {
          messageId: activeQuote.message.id,
          senderId: activeQuote.message.senderId,
          kind: activeQuote.message.kind || 'text',
          previewText: activeQuote.message.kind === 'image'
            ? activeQuote.message.content
            : truncateText(activeQuote.message.content, 100),
          previewImageUrl: activeQuote.message.image?.url,
        } : undefined
      );
      
      setMessage('');
      setActiveQuote(null);
    }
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
    const newValue = message.substring(0, start) + emoji + message.substring(end);
    
    setMessage(newValue);
    setShowEmojiPicker(false);
    
    // Set cursor position after emoji
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + emoji.length, start + emoji.length);
    }, 0);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageError('');

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setImageError('Please select a valid image file');
      return;
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
      setImageError('Image size must be less than 5MB');
      return;
    }

    // Create preview URL
    const previewUrl = URL.createObjectURL(file);

    // Read image to get dimensions and data URL
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      
      // Get image dimensions
      const img = new Image();
      img.onload = () => {
        const imageData: MessageImage = {
          url: dataUrl,
          mimeType: file.type,
          fileName: file.name,
          sizeBytes: file.size,
          width: img.width,
          height: img.height,
        };

        setPendingImage({
          file,
          previewUrl,
          image: imageData,
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);

    // Clear file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveImage = () => {
    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.previewUrl);
      setPendingImage(null);
      setImageError('');
    }
  };

  const handleCancelReply = () => {
    setActiveQuote(null);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };


  return (
    <div className="p-4 border-t border-gray-200 bg-white">
      {/* Reply preview bar */}
      {activeQuote && (
        <div className="mb-2 px-3 py-2 bg-blue-50 border-l-4 border-blue-500 rounded flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-blue-900 mb-0.5">
              Replying to {activeQuote.senderName}
            </p>
            <p className="text-xs text-blue-700 truncate">
              {activeQuote.message.kind === 'image' 
                ? `🖼️ ${activeQuote.message.content || 'Image'}`
                : activeQuote.message.content
              }
            </p>
          </div>
          <button
            onClick={handleCancelReply}
            className="ml-2 p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded transition-colors"
            title="Cancel reply"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Image preview */}
      {pendingImage && (
        <div className="mb-2 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="flex items-start gap-3">
            <img
              src={pendingImage.previewUrl}
              alt="Preview"
              className="w-20 h-20 object-cover rounded flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {pendingImage.file.name}
              </p>
              <p className="text-xs text-gray-500">
                {formatFileSize(pendingImage.file.size)}
              </p>
              {pendingImage.image.width && pendingImage.image.height && (
                <p className="text-xs text-gray-400">
                  {pendingImage.image.width} × {pendingImage.image.height}
                </p>
              )}
            </div>
            <button
              onClick={handleRemoveImage}
              className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
              title="Remove image"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Image error */}
      {imageError && (
        <div className="mb-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
          {imageError}
        </div>
      )}

      <div className="flex items-end gap-3">
        {/* Emoji button */}
        <div className="relative" ref={emojiPickerRef}>
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            disabled={disabled}
            className="flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Insert emoji"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          
          {/* Emoji picker popover */}
          {showEmojiPicker && (
            <div className="absolute bottom-full left-0 mb-2 p-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-64">
              <div className="grid grid-cols-6 gap-1">
                {EMOJI_LIST.map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => handleEmojiClick(emoji)}
                    className="p-2 text-2xl hover:bg-gray-100 rounded transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Image attachment button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled || !!pendingImage}
          className="flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          title="Attach image"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          className="hidden"
        />

        {/* Message textarea */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={pendingImage ? "Add a caption (optional)..." : "Type a message..."}
            disabled={disabled}
            rows={1}
            className="w-full px-4 py-3 border border-gray-300 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed max-h-32"
            style={{ minHeight: '48px' }}
          />
        </div>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={(!message.trim() && !pendingImage) || disabled}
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
