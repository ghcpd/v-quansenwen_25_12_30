import { Message, User } from '../types';
import { formatFullTime } from '../utils/helpers';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  sender: User | undefined;
  showSender?: boolean;
}

export default function MessageBubble({
  message,
  isOwn,
  sender,
  showSender = false,
}: MessageBubbleProps) {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-3`}>
      <div
        className={`max-w-[70%] ${isOwn ? 'order-1' : 'order-1'}`}
      >
        {showSender && !isOwn && sender && (
          <p className="text-xs text-gray-500 mb-1 ml-1">{sender.name}</p>
        )}
        <div
          className={`px-4 py-2 rounded-2xl ${
            isOwn
              ? 'bg-blue-500 text-white rounded-br-md'
              : 'bg-gray-100 text-gray-900 rounded-bl-md'
          }`}
        >
          <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
        </div>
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
