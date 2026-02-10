// User type
export interface User {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away' | 'busy';
  lastSeen?: string;
}

export type MessageKind = 'text' | 'image';

export interface MessageImage {
  url: string;
  mimeType: string;
  fileName: string;
  sizeBytes: number;
  width?: number;
  height?: number;
}

export interface MessageQuote {
  messageId: string;
  senderId: string;
  kind: MessageKind;
  senderName?: string;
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
  kind?: MessageKind; // Backward compatibility: treat missing as text
  image?: MessageImage;
  quote?: MessageQuote;
}

export interface SelectedImage {
  url: string;
  mimeType: string;
  fileName: string;
  sizeBytes: number;
  width?: number;
  height?: number;
  file?: File;
}

export interface QuoteDraft {
  messageId: string;
  senderId: string;
  senderName: string;
  kind: MessageKind;
  previewText?: string;
  previewImageUrl?: string;
}

export interface SendMessageInput {
  content: string;
  kind: MessageKind;
  image?: SelectedImage;
  quote?: MessageQuote;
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
  activeQuote?: QuoteDraft | null;
  pendingImage?: SelectedImage | null;
  selectedProfileUserId?: string | null;
}
