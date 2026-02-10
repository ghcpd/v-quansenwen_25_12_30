import { Conversation, User } from '../types';
import Avatar from './Avatar';
import { formatTime, truncateText } from '../utils/helpers';

interface ConversationItemProps {
  conversation: Conversation;
  currentUserId: string;
  isActive: boolean;
  onClick: () => void;
}

export default function ConversationItem({
  conversation,
  currentUserId,
  isActive,
  onClick,
}: ConversationItemProps) {
  // Get the other participant (for 1:1 conversations)
  const otherParticipant = conversation.participants.find(
    (p) => p.id !== currentUserId
  ) as User;

  const displayName = conversation.isGroup
    ? conversation.groupName
    : otherParticipant?.name || 'Unknown';

  // Get last message preview based on message kind
  const getLastMessagePreview = (): string => {
    if (!conversation.lastMessage) {
      return 'No messages yet';
    }

    const message = conversation.lastMessage;
    const messageKind = message.kind || 'text';

    if (messageKind === 'image') {
      // Image message preview
      if (message.content && message.content.trim()) {
        // Has caption
        const preview = `🖼️ Image: ${message.content}`;
        return truncateText(preview, 40);
      } else {
        // No caption
        return '🖼️ Image';
      }
    }

    // Text message - existing behavior
    return truncateText(message.content, 40);
  };

  const lastMessagePreview = getLastMessagePreview();

  const lastMessageTime = conversation.lastMessage
    ? formatTime(conversation.lastMessage.timestamp)
    : '';

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 hover:bg-gray-100 transition-colors text-left ${
        isActive ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
      }`}
    >
      <Avatar user={otherParticipant} size="md" showStatus />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-900 truncate">{displayName}</span>
          {lastMessageTime && (
            <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
              {lastMessageTime}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <span className="text-sm text-gray-500 truncate">{lastMessagePreview}</span>
          {conversation.unreadCount > 0 && (
            <span className="flex-shrink-0 ml-2 min-w-[20px] h-5 px-1.5 flex items-center justify-center bg-blue-500 text-white text-xs font-medium rounded-full">
              {conversation.unreadCount > 99 ? '99+' : conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
