import { useState, useCallback, useMemo } from 'react';
import { Conversation, Message, QuoteDraft, SelectedImage, SendMessageInput, MessageQuote } from './types';
import {
  currentUser,
  conversations as initialConversations,
  messagesData as initialMessages,
} from './data/mockData';
import { generateId } from './utils/helpers';
import ConversationList from './components/ConversationList';
import ChatWindow from './components/ChatWindow';
import ContactPanel from './components/ContactPanel';

export default function App() {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [showMobilePanel, setShowMobilePanel] = useState<'list' | 'chat' | 'contact'>('list');
  const [activeQuote, setActiveQuote] = useState<QuoteDraft | null>(null);
  const [pendingImage, setPendingImage] = useState<SelectedImage | null>(null);
  const [selectedProfileUserId, setSelectedProfileUserId] = useState<string | null>(null);

  // Get active conversation
  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;
  const activeMessages = activeConversationId ? messages[activeConversationId] || [] : [];

  const activeOtherParticipantId = useMemo(() => {
    if (!activeConversation) return null;
    const other = activeConversation.participants.find((p) => p.id !== currentUser.id);
    return other?.id || null;
  }, [activeConversation, currentUser.id]);

  // Handle selecting a conversation
  const handleSelectConversation = useCallback(
    (id: string) => {
      setActiveConversationId(id);
      setShowMobilePanel('chat');
      setActiveQuote(null);
      setPendingImage(null);

      const selectedConversation = conversations.find((c) => c.id === id);
      const otherParticipantId = selectedConversation?.participants.find((p) => p.id !== currentUser.id)?.id || null;
      setSelectedProfileUserId(otherParticipantId);

      // Mark conversation as read
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === id ? { ...conv, unreadCount: 0 } : conv
        )
      );

      // Mark messages as read
      setMessages((prev) => ({
        ...prev,
        [id]: (prev[id] || []).map((msg) => ({ ...msg, isRead: true })),
      }));
    },
    [conversations]
  );

  // Handle sending a message
  const handleSendMessage = useCallback(
    (payload: SendMessageInput) => {
      if (!activeConversationId) return;

      const imagePayload = payload.kind === 'image' && payload.image
        ? {
            url: payload.image.url,
            mimeType: payload.image.mimeType,
            fileName: payload.image.fileName,
            sizeBytes: payload.image.sizeBytes,
            width: payload.image.width,
            height: payload.image.height,
          }
        : undefined;

      const quotePayload: MessageQuote | undefined = activeQuote
        ? {
            messageId: activeQuote.messageId,
            senderId: activeQuote.senderId,
            senderName: activeQuote.senderName,
            kind: activeQuote.kind,
            previewText: activeQuote.previewText,
            previewImageUrl: activeQuote.previewImageUrl,
          }
        : undefined;

      const newMessage: Message = {
        id: generateId(),
        conversationId: activeConversationId,
        senderId: currentUser.id,
        content: payload.content,
        timestamp: new Date().toISOString(),
        isRead: false,
        kind: payload.kind,
        image: imagePayload,
        quote: quotePayload,
      };

      setMessages((prev) => ({
        ...prev,
        [activeConversationId]: [...(prev[activeConversationId] || []), newMessage],
      }));

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? { ...conv, lastMessage: newMessage }
            : conv
        )
      );

      setActiveQuote(null);
      setPendingImage(null);
    },
    [activeConversationId, activeQuote]
  );

  // Handle mobile back navigation
  const handleMobileBack = useCallback(() => {
    if (showMobilePanel === 'contact') {
      setShowMobilePanel('chat');
    } else {
      setShowMobilePanel('list');
      setActiveConversationId(null);
      setActiveQuote(null);
      setPendingImage(null);
      setSelectedProfileUserId(null);
    }
  }, [showMobilePanel]);

  const handleReplyToMessage = useCallback((message: Message, senderName: string) => {
    setActiveQuote({
      messageId: message.id,
      senderId: message.senderId,
      senderName,
      kind: message.kind || 'text',
      previewText: message.content || (message.kind === 'image' ? 'Image' : ''),
      previewImageUrl: message.kind === 'image' ? message.image?.url : undefined,
    });
    setShowMobilePanel((prev) => (prev === 'list' ? 'chat' : prev));
  }, []);

  const handleViewProfile = useCallback((userId: string) => {
    setSelectedProfileUserId(userId);
    setShowMobilePanel((prev) => (prev === 'list' ? 'contact' : prev === 'chat' ? 'contact' : prev));
  }, []);

  return (
    <div className="h-screen w-screen flex bg-gray-100 overflow-hidden">
      {/* Desktop layout - 3 columns */}
      <div className="hidden lg:flex w-full h-full">
        {/* Left panel - Conversation list */}
        <div className="w-80 flex-shrink-0 h-full">
          <ConversationList
            conversations={conversations}
            currentUser={currentUser}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
          />
        </div>

        {/* Middle panel - Chat window */}
        <div className="flex-1 h-full">
          <ChatWindow
            conversation={activeConversation}
            messages={activeMessages}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
            onReply={handleReplyToMessage}
            activeQuote={activeQuote}
            pendingImage={pendingImage}
            onPendingImageChange={setPendingImage}
            onCancelReply={() => setActiveQuote(null)}
            onViewProfile={handleViewProfile}
          />
        </div>

        {/* Right panel - Contact/profile */}
        <div className="w-72 flex-shrink-0 h-full">
          <ContactPanel
            conversation={activeConversation}
            currentUser={currentUser}
            selectedProfileUserId={selectedProfileUserId || activeOtherParticipantId}
          />
        </div>
      </div>

      {/* Tablet layout - 2 columns */}
      <div className="hidden md:flex lg:hidden w-full h-full">
        {/* Left panel - Conversation list */}
        <div className="w-80 flex-shrink-0 h-full">
          <ConversationList
            conversations={conversations}
            currentUser={currentUser}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
          />
        </div>

        {/* Right panel - Chat window or Contact panel toggle */}
        <div className="flex-1 h-full relative">
          {showMobilePanel === 'contact' && activeConversation ? (
            <div className="h-full">
              <div className="absolute top-3 left-3 z-10">
                <button
                  onClick={() => setShowMobilePanel('chat')}
                  className="p-2 bg-white rounded-full shadow hover:bg-gray-100"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              </div>
              <ContactPanel
                conversation={activeConversation}
                currentUser={currentUser}
                selectedProfileUserId={selectedProfileUserId || activeOtherParticipantId}
              />
            </div>
          ) : (
            <div className="h-full relative">
              {activeConversation && (
                <button
                  onClick={() => setShowMobilePanel('contact')}
                  className="absolute top-3 right-14 z-10 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                  title="View contact"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
              )}
              <ChatWindow
                conversation={activeConversation}
                messages={activeMessages}
                currentUser={currentUser}
                onSendMessage={handleSendMessage}
                onReply={handleReplyToMessage}
                activeQuote={activeQuote}
                pendingImage={pendingImage}
                onPendingImageChange={setPendingImage}
                onCancelReply={() => setActiveQuote(null)}
                onViewProfile={handleViewProfile}
              />
            </div>
          )}
        </div>
      </div>

      {/* Mobile layout - Single panel with navigation */}
      <div className="flex md:hidden w-full h-full">
        {/* Conversation list panel */}
        <div
          className={`absolute inset-0 transition-transform duration-300 ${
            showMobilePanel === 'list' ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <ConversationList
            conversations={conversations}
            currentUser={currentUser}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
          />
        </div>

        {/* Chat window panel */}
        <div
          className={`absolute inset-0 transition-transform duration-300 ${
            showMobilePanel === 'chat'
              ? 'translate-x-0'
              : showMobilePanel === 'list'
              ? 'translate-x-full'
              : '-translate-x-full'
          }`}
        >
          <div className="h-full relative">
            <button
              onClick={handleMobileBack}
              className="absolute top-3 left-3 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            {activeConversation && (
              <button
                onClick={() => setShowMobilePanel('contact')}
                className="absolute top-3 right-14 z-10 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                title="View contact"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            )}
            <ChatWindow
              conversation={activeConversation}
              messages={activeMessages}
              currentUser={currentUser}
              onSendMessage={handleSendMessage}
              onReply={handleReplyToMessage}
              activeQuote={activeQuote}
              pendingImage={pendingImage}
              onPendingImageChange={setPendingImage}
              onCancelReply={() => setActiveQuote(null)}
              onViewProfile={handleViewProfile}
            />
          </div>
        </div>

        {/* Contact panel */}
        <div
          className={`absolute inset-0 transition-transform duration-300 ${
            showMobilePanel === 'contact' ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="h-full relative">
            <button
              onClick={handleMobileBack}
              className="absolute top-3 left-3 z-10 p-2 bg-white rounded-full shadow hover:bg-gray-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <ContactPanel
              conversation={activeConversation}
              currentUser={currentUser}
              selectedProfileUserId={selectedProfileUserId || activeOtherParticipantId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
