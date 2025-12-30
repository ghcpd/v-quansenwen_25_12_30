import { useEffect, useRef, useState, useCallback } from 'react';
import { Conversation, Message, User, ActiveQuote, PendingImage } from '../types';
import Avatar from './Avatar';
import MessageBubble from './MessageBubble';
import MessageInput from './MessageInput';

interface ChatWindowProps {
  conversation: Conversation | null;
  messages: Message[];
  currentUser: User;
  onSendMessage: (content: string, quote?: ActiveQuote | null) => void;
  onSendImageMessage?: (image: PendingImage, caption: string, quote?: ActiveQuote | null) => void;
  onOpenProfile?: (userId: string) => void;
}

export default function ChatWindow({
  conversation,
  messages,
  currentUser,
  onSendMessage,
  onSendImageMessage,
  onOpenProfile,
}: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messageRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const [activeQuote, setActiveQuote] = useState<ActiveQuote | null>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Clear active quote when conversation changes
  useEffect(() => {
    setActiveQuote(null);
  }, [conversation?.id]);

  // Handle reply action
  const handleReply = useCallback((message: Message) => {
    const sender = conversation?.participants.find(p => p.id === message.senderId);
    const messageKind = message.kind || 'text';

    setActiveQuote({
      messageId: message.id,
      senderId: message.senderId,
      senderName: sender?.name || 'Unknown',
      kind: messageKind,
      previewText: messageKind === 'text' ? message.content : undefined,
      previewImageUrl: messageKind === 'image' ? message.image?.url : undefined,
    });
  }, [conversation?.participants]);

  // Handle cancel quote
  const handleCancelQuote = useCallback(() => {
    setActiveQuote(null);
  }, []);

  // Handle click on quote block to scroll to original message
  const handleClickQuote = useCallback((messageId: string) => {
    const messageElement = messageRefs.current.get(messageId);
    if (messageElement) {
      messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add highlight effect
      messageElement.classList.add('bg-yellow-100');
      setTimeout(() => {
        messageElement.classList.remove('bg-yellow-100');
      }, 1500);
    }
  }, []);

  // Handle send message with quote
  const handleSendMessage = useCallback((content: string) => {
    onSendMessage(content, activeQuote);
    setActiveQuote(null);
  }, [onSendMessage, activeQuote]);

  // Handle send image message with quote
  const handleSendImageMessage = useCallback((image: PendingImage, caption: string) => {
    if (onSendImageMessage) {
      onSendImageMessage(image, caption, activeQuote);
      setActiveQuote(null);
    }
  }, [onSendImageMessage, activeQuote]);

  // Handle profile click
  const handleOpenProfile = useCallback((userId: string) => {
    if (onOpenProfile) {
      onOpenProfile(userId);
    }
  }, [onOpenProfile]);

  // Handle header click to open profile
  const handleHeaderProfileClick = useCallback(() => {
    const otherParticipant = conversation?.participants.find(
      (p) => p.id !== currentUser.id
    );
    if (otherParticipant && onOpenProfile) {
      onOpenProfile(otherParticipant.id);
    }
  }, [conversation?.participants, currentUser.id, onOpenProfile]);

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
      {/* Chat header - clickable for profile */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 bg-white">
        {otherParticipant && (
          <div
            className="cursor-pointer"
            onClick={handleHeaderProfileClick}
            title={`View ${otherParticipant.name}'s profile`}
          >
            <Avatar user={otherParticipant} size="md" showStatus />
          </div>
        )}
        <div
          className="flex-1 min-w-0 cursor-pointer"
          onClick={handleHeaderProfileClick}
          title={`View ${otherParticipant?.name}'s profile`}
        >
          <h2 className="font-semibold text-gray-900 truncate hover:text-blue-600 transition-colors">
            {displayName}
          </h2>
          <p className={`text-sm ${statusColor}`}>{statusText}</p>
        </div>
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
      <div ref={messagesContainerRef} className="flex-1 overflow-y-auto p-4 bg-gray-50">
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
                <div
                  key={message.id}
                  ref={(el) => {
                    if (el) {
                      messageRefs.current.set(message.id, el);
                    }
                  }}
                  className="transition-colors duration-500"
                >
                  <MessageBubble
                    message={message}
                    isOwn={message.senderId === currentUser.id}
                    sender={sender}
                    onReply={handleReply}
                    onClickQuote={handleClickQuote}
                    onClickSenderProfile={handleOpenProfile}
                    allParticipants={conversation.participants}
                  />
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Message input */}
      <MessageInput
        onSendMessage={handleSendMessage}
        onSendImageMessage={handleSendImageMessage}
        activeQuote={activeQuote}
        onCancelQuote={handleCancelQuote}
      />
    </div>
  );
}
