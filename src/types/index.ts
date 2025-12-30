// User type
export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastSeen?: string;
}

// Message kind type
export type MessageKind = 'text' | 'image';

// Image attachment type
export interface MessageImage {
  url: string;
  mimeType: string;
  fileName: string;
  sizeBytes: number;
  width?: number;
  height?: number;
}

// Quote (reply) reference type
export interface MessageQuote {
  messageId: string;
  senderId: string;
  kind: MessageKind;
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
  kind?: MessageKind; // 'text' | 'image', defaults to 'text' for backward compatibility
  image?: MessageImage; // Present only when kind='image'
  quote?: MessageQuote; // Present when message is a reply
}

// Pending image for upload preview
export interface PendingImage {
  file: File;
  previewUrl: string;
  fileName: string;
  sizeBytes: number;
  mimeType: string;
}

// Active quote state for reply
export interface ActiveQuote {
  messageId: string;
  senderId: string;
  senderName: string;
  kind: MessageKind;
  previewText?: string;
  previewImageUrl?: string;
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
