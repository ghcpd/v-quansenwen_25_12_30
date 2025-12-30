import { Message, User } from '../types';
import { formatFullTime, truncateText } from '../utils/helpers';
import Avatar from './Avatar';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  sender: User | undefined;
  showSender?: boolean;
  messageRef?: (el: HTMLDivElement | null) => void;
  onReply: () => void;
  onQuoteNavigate: (messageId: string) => void;
  onViewProfile: (userId: string) => void;
}

export default function MessageBubble({
  message,
  isOwn,
  sender,
  showSender = false,
  messageRef,
  onReply,
  onQuoteNavigate,
  onViewProfile,
}: MessageBubbleProps) {
  const messageKind = message.kind || 'text';
  const showQuote = !!message.quote;

  const quoteSenderName = message.quote?.senderName || message.quote?.senderId;

  const handleQuoteClick = () => {
    if (message.quote) {
      onQuoteNavigate(message.quote.messageId);
    }
  };

  const handleReply = () => {
    onReply();
  };

  return (
    <div
      ref={messageRef}
      id={`message-${message.id}`}
      className={`group flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4 items-end gap-2`}
    >
      {!isOwn && sender && (
        <button onClick={() => onViewProfile(sender.id)} title={sender.name} className="flex-shrink-0">
          <Avatar user={sender} size="sm" />
        </button>
      )}
      <div className={`max-w-[75%] ${isOwn ? 'order-1' : 'order-1'}`}>
        {showSender && sender && (
          <button
            onClick={() => onViewProfile(sender.id)}
            className="text-xs text-gray-500 mb-1 ml-1 hover:underline"
          >
            {sender.name}
          </button>
        )}
        <div
          className={`relative px-4 py-3 rounded-2xl shadow-sm ${
            isOwn
              ? 'bg-blue-500 text-white rounded-br-md'
              : 'bg-gray-100 text-gray-900 rounded-bl-md'
          }`}
        >
          {showQuote && message.quote && (
            <button
              onClick={handleQuoteClick}
              className={`w-full text-left mb-2 p-2 rounded-xl border text-xs ${
                isOwn ? 'border-blue-300/70 bg-blue-400/40' : 'border-gray-200 bg-white/80'
              } hover:bg-opacity-80 transition-colors`}
            >
              <p className="font-semibold truncate">Replying to {quoteSenderName}</p>
              {message.quote.kind === 'image' ? (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-lg">🖼️</span>
                  <span className="text-xs truncate">
                    {message.quote.previewText ? truncateText(message.quote.previewText, 40) : 'Image'}
                  </span>
                  {message.quote.previewImageUrl && (
                    <span className="inline-block w-10 h-10 rounded-md overflow-hidden bg-gray-100">
                      <img
                        src={message.quote.previewImageUrl}
                        alt="Quoted image"
                        className="object-cover w-full h-full"
                        loading="lazy"
                      />
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-xs text-gray-600 max-h-10 overflow-hidden">
                  {truncateText(message.quote.previewText || message.quote.previewImageUrl || 'Quoted message', 120)}
                </p>
              )}
            </button>
          )}

          {messageKind === 'image' && message.image ? (
            <div className="space-y-2">
              <a href={message.image.url} target="_blank" rel="noreferrer" className="block">
                <img
                  src={message.image.url}
                  alt={message.image.fileName}
                  className="rounded-xl max-h-72 object-contain bg-white"
                  loading="lazy"
                />
              </a>
              {message.content && (
                <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
              )}
            </div>
          ) : (
            <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
          )}

          <div className="absolute -top-3 right-2 flex items-center gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleReply}
              className={`text-xs px-2 py-1 rounded-full ${
                isOwn ? 'bg-blue-600 text-white' : 'bg-white text-gray-600'
              } shadow`}
              title="Reply"
            >
              Reply
            </button>
          </div>
        </div>
        <div className={`flex items-center gap-2 text-xs text-gray-400 mt-1 ${isOwn ? 'justify-end mr-1' : 'ml-1'}`}>
          <span>{formatFullTime(message.timestamp)}</span>
          {sender && (
            <button
              onClick={() => onViewProfile(sender.id)}
              className="hover:underline"
            >
              {sender.name}
            </button>
          )}
          {isOwn && (
            <span className="ml-1">
              {message.isRead ? '✓✓' : '✓'}
            </span>
          )}
        </div>
      </div>
      {isOwn && sender && (
        <button onClick={() => onViewProfile(sender.id)} title={sender.name} className="flex-shrink-0 order-2">
          <Avatar user={sender} size="sm" />
        </button>
      )}
    </div>
  );
}
