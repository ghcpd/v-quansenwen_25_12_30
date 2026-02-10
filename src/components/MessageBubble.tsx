import { Message, User } from '../types';
import { formatFullTime, truncateText } from '../utils/helpers';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  sender: User | undefined;
  showSender?: boolean;
  allMessages?: Message[];
  onReply?: (message: Message) => void;
  onViewProfile: (userId: string) => void;
  messagesContainerRef?: React.RefObject<HTMLDivElement>;
}

export default function MessageBubble({
  message,
  isOwn,
  sender,
  showSender = false,
  allMessages = [],
  onReply,
  onViewProfile,
  messagesContainerRef,
}: MessageBubbleProps) {
  const messageKind = message.kind || 'text';

  const handleReply = () => {
    if (!sender) return;
    
    // Dispatch custom event for MessageInput to listen
    window.dispatchEvent(new CustomEvent('reply-to-message', {
      detail: {
        message,
        senderName: sender.name,
      },
    }));
    
    if (onReply) {
      onReply(message);
    }
  };

  const handleQuoteClick = () => {
    if (!message.quote || !messagesContainerRef?.current) return;
    
    // Find the quoted message element
    const quotedElement = document.getElementById(`message-${message.quote.messageId}`);
    if (quotedElement) {
      quotedElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Highlight the message briefly
      quotedElement.classList.add('bg-yellow-100');
      setTimeout(() => {
        quotedElement.classList.remove('bg-yellow-100');
      }, 1500);
    }
  };

  const getQuotedSender = (): User | undefined => {
    if (!message.quote) return undefined;
    // In a real app, we'd have a users list. For now, we can derive from the messages
    const quotedMsg = allMessages.find(m => m.id === message.quote?.messageId);
    return quotedMsg ? { id: message.quote.senderId, name: 'User', avatar: '', status: 'online' } : undefined;
  };

  const quotedSenderName = message.quote 
    ? allMessages.find(m => m.id === message.quote?.messageId)?.senderId === sender?.id
      ? sender.name
      : 'User'
    : '';

  return (
    <div 
      id={`message-${message.id}`}
      className={`group flex ${isOwn ? 'justify-end' : 'justify-start'} mb-3 transition-colors duration-300`}
    >
      {/* Avatar for received messages */}
      {!isOwn && sender && (
        <button
          onClick={() => onViewProfile(sender.id)}
          className="flex-shrink-0 mr-2"
        >
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">
            {sender.name.substring(0, 2).toUpperCase()}
          </div>
        </button>
      )}

      <div className={`max-w-[70%] ${isOwn ? 'order-1' : 'order-1'}`}>
        {/* Sender name for group chats */}
        {showSender && !isOwn && sender && (
          <button
            onClick={() => onViewProfile(sender.id)}
            className="text-xs text-gray-500 mb-1 ml-1 hover:text-gray-700 hover:underline"
          >
            {sender.name}
          </button>
        )}

        {/* Quote block */}
        {message.quote && (
          <button
            onClick={handleQuoteClick}
            className={`block w-full text-left mb-1 px-3 py-2 rounded-lg border-l-4 ${
              isOwn
                ? 'bg-blue-400 border-blue-200'
                : 'bg-gray-200 border-gray-400'
            }`}
          >
            <p className={`text-xs font-semibold ${isOwn ? 'text-blue-100' : 'text-gray-600'} mb-0.5`}>
              {quotedSenderName}
            </p>
            {message.quote.previewImageUrl && (
              <img
                src={message.quote.previewImageUrl}
                alt="Quoted"
                className="w-12 h-12 object-cover rounded mb-1"
              />
            )}
            <p className={`text-xs ${isOwn ? 'text-blue-50' : 'text-gray-600'} line-clamp-2`}>
              {message.quote.kind === 'image'
                ? `🖼️ ${message.quote.previewText || 'Image'}`
                : message.quote.previewText || ''}
            </p>
          </button>
        )}

        {/* Message bubble */}
        <div
          className={`px-4 py-2 rounded-2xl ${
            isOwn
              ? 'bg-blue-500 text-white rounded-br-md'
              : 'bg-gray-100 text-gray-900 rounded-bl-md'
          } relative`}
        >
          {/* Image message */}
          {messageKind === 'image' && message.image && (
            <div className="mb-2">
              <a
                href={message.image.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <img
                  src={message.image.url}
                  alt={message.image.fileName}
                  className="rounded-lg max-w-full h-auto cursor-pointer hover:opacity-90 transition-opacity"
                  style={{ maxHeight: '400px', objectFit: 'contain' }}
                />
              </a>
            </div>
          )}

          {/* Text content (or caption for images) */}
          {message.content && (
            <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
          )}

          {/* Reply button (hover on desktop, visible on mobile) */}
          <button
            onClick={handleReply}
            className={`absolute ${isOwn ? 'left-0 -translate-x-full' : 'right-0 translate-x-full'} top-1/2 -translate-y-1/2 p-1.5 bg-white border border-gray-200 rounded-full shadow-sm opacity-0 group-hover:opacity-100 hover:bg-gray-50 transition-all md:opacity-100 md:block`}
            title="Reply"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
            </svg>
          </button>
        </div>

        {/* Timestamp and read status */}
        <p
          className={`text-xs text-gray-400 mt-1 ${
            isOwn ? 'text-right mr-1' : 'ml-1'
          }`}
        >
          {formatFullTime(message.timestamp)}
          {isOwn && (
            <span className="ml-1">
              {message.isRead ? '✓✓' : '✓'}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}
