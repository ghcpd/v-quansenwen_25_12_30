import { useState } from 'react';
import { Message, User } from '../types';
import { formatFullTime, truncateText } from '../utils/helpers';
import Avatar from './Avatar';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  sender: User | undefined;
  showSender?: boolean;
  onReply?: (message: Message) => void;
  onClickQuote?: (messageId: string) => void;
  onClickSenderProfile?: (userId: string) => void;
  allParticipants?: User[];
}

export default function MessageBubble({
  message,
  isOwn,
  sender,
  showSender = false,
  onReply,
  onClickQuote,
  onClickSenderProfile,
  allParticipants = [],
}: MessageBubbleProps) {
  const [showReplyAction, setShowReplyAction] = useState(false);

  const messageKind = message.kind || 'text';
  const isImageMessage = messageKind === 'image';

  // Get quoted message sender name
  const getQuotedSenderName = () => {
    if (!message.quote) return 'Unknown';
    const quotedSender = allParticipants.find(p => p.id === message.quote!.senderId);
    return quotedSender?.name || 'Unknown';
  };

  // Handle reply action click
  const handleReplyClick = () => {
    if (onReply) {
      onReply(message);
    }
  };

  // Handle quote block click
  const handleQuoteClick = () => {
    if (onClickQuote && message.quote) {
      onClickQuote(message.quote.messageId);
    }
  };

  // Handle sender profile click
  const handleSenderClick = () => {
    if (onClickSenderProfile && sender) {
      onClickSenderProfile(sender.id);
    }
  };

  // Handle image click - open in new tab
  const handleImageClick = () => {
    if (isImageMessage && message.image?.url) {
      window.open(message.image.url, '_blank');
    }
  };

  return (
    <div
      className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-3 group`}
      onMouseEnter={() => setShowReplyAction(true)}
      onMouseLeave={() => setShowReplyAction(false)}
    >
      {/* Avatar for non-own messages */}
      {!isOwn && sender && (
        <div
          className="mr-2 flex-shrink-0 cursor-pointer"
          onClick={handleSenderClick}
          title={`View ${sender.name}'s profile`}
        >
          <Avatar user={sender} size="sm" />
        </div>
      )}

      <div className={`max-w-[70%] ${isOwn ? 'order-1' : 'order-1'}`}>
        {/* Sender name (clickable for profile) */}
        {showSender && !isOwn && sender && (
          <p
            className="text-xs text-gray-500 mb-1 ml-1 cursor-pointer hover:text-blue-500 hover:underline"
            onClick={handleSenderClick}
            title={`View ${sender.name}'s profile`}
          >
            {sender.name}
          </p>
        )}

        {/* Message bubble container */}
        <div className="relative">
          {/* Reply action button - visible on hover */}
          {showReplyAction && onReply && (
            <button
              onClick={handleReplyClick}
              className={`absolute top-1/2 -translate-y-1/2 ${
                isOwn ? '-left-8' : '-right-8'
              } p-1 bg-white rounded-full shadow hover:bg-gray-100 transition-colors z-10`}
              title="Reply"
            >
              <svg
                className="w-4 h-4 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
                />
              </svg>
            </button>
          )}

          <div
            className={`rounded-2xl overflow-hidden ${
              isOwn
                ? 'bg-blue-500 text-white rounded-br-md'
                : 'bg-gray-100 text-gray-900 rounded-bl-md'
            }`}
          >
            {/* Quote block */}
            {message.quote && (
              <div
                onClick={handleQuoteClick}
                className={`px-3 py-2 border-l-4 cursor-pointer ${
                  isOwn
                    ? 'bg-blue-600 border-blue-300'
                    : 'bg-gray-200 border-gray-400'
                }`}
                title="Click to scroll to original message"
              >
                <p className={`text-xs font-medium mb-0.5 ${isOwn ? 'text-blue-200' : 'text-gray-600'}`}>
                  {getQuotedSenderName()}
                </p>
                {message.quote.kind === 'image' ? (
                  <div className="flex items-center gap-1">
                    {message.quote.previewImageUrl && (
                      <img
                        src={message.quote.previewImageUrl}
                        alt="Quoted image"
                        className="w-8 h-8 rounded object-cover"
                      />
                    )}
                    <span className={`text-xs ${isOwn ? 'text-blue-100' : 'text-gray-500'}`}>
                      🖼️ Image
                    </span>
                  </div>
                ) : (
                  <p className={`text-xs ${isOwn ? 'text-blue-100' : 'text-gray-500'} line-clamp-2`}>
                    {truncateText(message.quote.previewText || '', 60)}
                  </p>
                )}
              </div>
            )}

            {/* Message content */}
            <div className="px-4 py-2">
              {/* Image message */}
              {isImageMessage && message.image && (
                <div className="mb-2">
                  <img
                    src={message.image.url}
                    alt={message.image.fileName}
                    className="max-w-full rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                    style={{ maxHeight: '300px', objectFit: 'contain' }}
                    onClick={handleImageClick}
                    title="Click to open in new tab"
                  />
                </div>
              )}

              {/* Text content (or caption for image messages) */}
              {message.content && (
                <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
              )}
            </div>
          </div>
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
