import { useState, useCallback } from 'react';
import { Conversation, Message, ActiveQuote, PendingImage } from './types';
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
  const [selectedProfileUserId, setSelectedProfileUserId] = useState<string | null>(null);

  // Get active conversation
  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;
  const activeMessages = activeConversationId ? messages[activeConversationId] || [] : [];

  // Handle selecting a conversation
  const handleSelectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
    setShowMobilePanel('chat');
    setSelectedProfileUserId(null); // Reset selected profile when changing conversation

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
  }, []);

  // Handle sending a text message (with optional quote)
  const handleSendMessage = useCallback(
    (content: string, quote?: ActiveQuote | null) => {
      if (!activeConversationId) return;

      const newMessage: Message = {
        id: generateId(),
        conversationId: activeConversationId,
        senderId: currentUser.id,
        content,
        timestamp: new Date().toISOString(),
        isRead: false,
        kind: 'text',
        quote: quote ? {
          messageId: quote.messageId,
          senderId: quote.senderId,
          kind: quote.kind,
          previewText: quote.previewText,
          previewImageUrl: quote.previewImageUrl,
        } : undefined,
      };

      // Add message to messages list
      setMessages((prev) => ({
        ...prev,
        [activeConversationId]: [...(prev[activeConversationId] || []), newMessage],
      }));

      // Update conversation's last message
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? { ...conv, lastMessage: newMessage }
            : conv
        )
      );
    },
    [activeConversationId]
  );

  // Handle sending an image message (with optional quote)
  const handleSendImageMessage = useCallback(
    (image: PendingImage, caption: string, quote?: ActiveQuote | null) => {
      if (!activeConversationId) return;

      // Read file as data URL for persistence
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;

        const newMessage: Message = {
          id: generateId(),
          conversationId: activeConversationId,
          senderId: currentUser.id,
          content: caption,
          timestamp: new Date().toISOString(),
          isRead: false,
          kind: 'image',
          image: {
            url: dataUrl,
            mimeType: image.mimeType,
            fileName: image.fileName,
            sizeBytes: image.sizeBytes,
          },
          quote: quote ? {
            messageId: quote.messageId,
            senderId: quote.senderId,
            kind: quote.kind,
            previewText: quote.previewText,
            previewImageUrl: quote.previewImageUrl,
          } : undefined,
        };

        // Add message to messages list
        setMessages((prev) => ({
          ...prev,
          [activeConversationId]: [...(prev[activeConversationId] || []), newMessage],
        }));

        // Update conversation's last message
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === activeConversationId
              ? { ...conv, lastMessage: newMessage }
              : conv
          )
        );
      };

      reader.readAsDataURL(image.file);
    },
    [activeConversationId]
  );

  // Handle opening user profile
  const handleOpenProfile = useCallback((userId: string) => {
    setSelectedProfileUserId(userId);
    // On tablet/mobile, switch to contact panel
    if (window.innerWidth < 1024) {
      setShowMobilePanel('contact');
    }
  }, []);

  // Handle mobile back navigation
  const handleMobileBack = useCallback(() => {
    if (showMobilePanel === 'contact') {
      setShowMobilePanel('chat');
      setSelectedProfileUserId(null);
    } else {
      setShowMobilePanel('list');
      setActiveConversationId(null);
    }
  }, [showMobilePanel]);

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
            onSendImageMessage={handleSendImageMessage}
            onOpenProfile={handleOpenProfile}
          />
        </div>

        {/* Right panel - Contact/profile */}
        <div className="w-72 flex-shrink-0 h-full">
          <ContactPanel
            conversation={activeConversation}
            currentUser={currentUser}
            selectedUserId={selectedProfileUserId}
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
                  onClick={() => {
                    setShowMobilePanel('chat');
                    setSelectedProfileUserId(null);
                  }}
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
                selectedUserId={selectedProfileUserId}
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
                onSendImageMessage={handleSendImageMessage}
                onOpenProfile={handleOpenProfile}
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
              onSendImageMessage={handleSendImageMessage}
              onOpenProfile={handleOpenProfile}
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
              selectedUserId={selectedProfileUserId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
