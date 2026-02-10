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

  // Handle last message preview for different message types
  let lastMessagePreview = 'No messages yet';
  if (conversation.lastMessage) {
    const msg = conversation.lastMessage;
    const msgKind = msg.kind || 'text';
    
    if (msgKind === 'image') {
      // Image message preview
      if (msg.content && msg.content.trim()) {
        // Has caption
        lastMessagePreview = truncateText(`🖼️ Image: ${msg.content}`, 40);
      } else {
        lastMessagePreview = '🖼️ Image';
      }
    } else {
      // Text message preview
      lastMessagePreview = truncateText(msg.content, 40);
    }
  }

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
