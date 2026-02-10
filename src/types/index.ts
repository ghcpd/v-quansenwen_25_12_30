// User type
export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastSeen?: string;
}

// Image data for messages
export interface MessageImage {
  url: string; // Data URL or object URL
  mimeType: string;
  fileName: string;
  sizeBytes: number;
  width?: number;
  height?: number;
}

// Quote data for reply messages
export interface MessageQuote {
  messageId: string;
  senderId: string;
  kind: 'text' | 'image';
  previewText?: string;
  previewImageUrl?: string;
}

// Message type
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  kind?: 'text' | 'image'; // Optional for backward compatibility
  image?: MessageImage; // Present only when kind='image'
  quote?: MessageQuote; // Present only when replying to a message
}

// Conversation type
export interface Conversation {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  isGroup: boolean;
  groupName?: string;
  groupAvatar?: string;
}

// App state type
export interface AppState {
  currentUser: User;
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  activeConversationId: string | null;
  searchQuery: string;
  showUnreadOnly: boolean;
}
