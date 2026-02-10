import { useEffect, useRef, useCallback } from 'react';
import { Conversation, Message, QuoteDraft, SelectedImage, User } from '../types';
import Avatar from './Avatar';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';

interface ChatWindowProps {
  conversation: Conversation | null;
  messages: Message[];
  currentUser: User;
  onSendMessage: (payload: { content: string; kind: 'text' | 'image'; image?: SelectedImage }) => void;
  onReply: (message: Message, senderName: string) => void;
  activeQuote: QuoteDraft | null;
  pendingImage: SelectedImage | null;
  onPendingImageChange: (image: SelectedImage | null) => void;
  onCancelReply: () => void;
  onViewProfile: (userId: string) => void;
}

export default function ChatWindow({
  conversation,
  messages,
  currentUser,
  onSendMessage,
  onReply,
  activeQuote,
  pendingImage,
  onPendingImageChange,
  onCancelReply,
  onViewProfile,
}: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const registerMessageRef = useCallback((id: string) => (el: HTMLDivElement | null) => {
    if (el) {
      messageRefs.current[id] = el;
    } else {
      delete messageRefs.current[id];
    }
  }, []);

  const scrollToMessage = useCallback((messageId: string) => {
    const target = messageRefs.current[messageId];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // No conversation selected state
  if (!conversation) {
    return (
      <div className="flex flex-col h-full bg-gray-50 items-center justify-center">
        <svg
          className="w-24 h-24 text-gray-300 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
        <h2 className="text-xl font-semibold text-gray-500 mb-2">
          Select a conversation
        </h2>
        <p className="text-gray-400 text-center max-w-xs">
          Choose a conversation from the list to start chatting
        </p>
      </div>
    );
  }

  const otherParticipant = conversation.participants.find(
    (p) => p.id !== currentUser.id
  );

  const displayName = conversation.isGroup
    ? conversation.groupName
    : otherParticipant?.name || 'Unknown';

  const statusText =
    otherParticipant?.status === 'online'
      ? 'Online'
      : otherParticipant?.status === 'away'
      ? 'Away'
      : otherParticipant?.status === 'busy'
      ? 'Busy'
      : otherParticipant?.lastSeen
      ? `Last seen ${otherParticipant.lastSeen}`
      : 'Offline';

  const statusColor =
    otherParticipant?.status === 'online'
      ? 'text-green-500'
      : otherParticipant?.status === 'away'
      ? 'text-yellow-500'
      : otherParticipant?.status === 'busy'
      ? 'text-red-500'
      : 'text-gray-400';

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 bg-white">
        {otherParticipant && (
          <button
            onClick={() => onViewProfile(otherParticipant.id)}
            className="flex items-center gap-3 focus:outline-none"
            title="View profile"
          >
            <Avatar user={otherParticipant} size="md" showStatus />
          </button>
        )}
        <button
          onClick={() => otherParticipant && onViewProfile(otherParticipant.id)}
          className="flex-1 min-w-0 text-left"
        >
          <h2 className="font-semibold text-gray-900 truncate">{displayName}</h2>
          <p className={`text-sm ${statusColor}`}>{statusText}</p>
        </button>
        <button
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          title="More options"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <svg
              className="w-16 h-16 text-gray-300 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
              />
            </svg>
            <p className="text-gray-500 font-medium">No messages yet</p>
            <p className="text-gray-400 text-sm mt-1">
              Send a message to start the conversation
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => {
              const sender = conversation.participants.find(
                (p) => p.id === message.senderId
              );
              return (
                <MessageBubble
                  key={message.id}
                  messageRef={registerMessageRef(message.id)}
                  message={message}
                  isOwn={message.senderId === currentUser.id}
                  sender={sender}
                  showSender={conversation.isGroup}
                  onReply={() => onReply(message, sender?.name || 'Unknown')}
                  onQuoteNavigate={scrollToMessage}
                  onViewProfile={onViewProfile}
                />
              );
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Message input */}
      <MessageInput
        onSendMessage={onSendMessage}
        disabled={!conversation}
        activeQuote={activeQuote}
        onCancelReply={onCancelReply}
        pendingImage={pendingImage}
        onPendingImageChange={onPendingImageChange}
      />
    </div>
  );
}
