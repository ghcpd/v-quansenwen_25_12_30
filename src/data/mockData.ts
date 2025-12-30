import { User, Conversation, Message } from '../types';

// Current user
export const currentUser: User = {
  id: 'user-1',
  name: 'John Doe',
  avatar: '',
  status: 'online',
};

// Other users
export const users: User[] = [
  {
    id: 'user-2',
    name: 'Alice Johnson',
    avatar: '',
    status: 'online',
  },
  {
    id: 'user-3',
    name: 'Bob Smith',
    avatar: '',
    status: 'away',
    lastSeen: '10 minutes ago',
  },
  {
    id: 'user-4',
    name: 'Carol Williams',
    avatar: '',
    status: 'offline',
    lastSeen: '2 hours ago',
  },
  {
    id: 'user-5',
    name: 'David Brown',
    avatar: '',
    status: 'busy',
  },
  {
    id: 'user-6',
    name: 'Emma Davis',
    avatar: '',
    status: 'online',
  },
];

// Messages
export const messagesData: Record<string, Message[]> = {
  'conv-1': [
    {
      id: 'msg-1',
      conversationId: 'conv-1',
      senderId: 'user-2',
      content: 'Hey! How are you doing today?',
      timestamp: '2025-12-29T09:00:00Z',
      isRead: true,
    },
    {
      id: 'msg-2',
      conversationId: 'conv-1',
      senderId: 'user-1',
      content: 'Hi Alice! I\'m doing great, thanks for asking! How about you?',
      timestamp: '2025-12-29T09:05:00Z',
      isRead: true,
    },
    {
      id: 'msg-3',
      conversationId: 'conv-1',
      senderId: 'user-2',
      content: 'Pretty good! Just working on the new project. Did you get a chance to review the documents I sent?',
      timestamp: '2025-12-29T09:10:00Z',
      isRead: true,
    },
    {
      id: 'msg-4',
      conversationId: 'conv-1',
      senderId: 'user-1',
      content: 'Yes, I looked through them yesterday. The proposal looks solid!',
      timestamp: '2025-12-29T09:15:00Z',
      isRead: true,
    },
    {
      id: 'msg-5',
      conversationId: 'conv-1',
      senderId: 'user-2',
      content: 'Great! Let\'s schedule a meeting to discuss the next steps.',
      timestamp: '2025-12-29T09:20:00Z',
      isRead: false,
    },
  ],
  'conv-2': [
    {
      id: 'msg-6',
      conversationId: 'conv-2',
      senderId: 'user-3',
      content: 'Can you send me the report when you get a chance?',
      timestamp: '2025-12-29T08:30:00Z',
      isRead: true,
    },
    {
      id: 'msg-7',
      conversationId: 'conv-2',
      senderId: 'user-1',
      content: 'Sure thing! I\'ll send it over in about an hour.',
      timestamp: '2025-12-29T08:35:00Z',
      isRead: true,
    },
    {
      id: 'msg-8',
      conversationId: 'conv-2',
      senderId: 'user-3',
      content: 'Perfect, thanks!',
      timestamp: '2025-12-29T08:40:00Z',
      isRead: true,
    },
  ],
  'conv-3': [
    {
      id: 'msg-9',
      conversationId: 'conv-3',
      senderId: 'user-4',
      content: 'Hey, are we still on for lunch tomorrow?',
      timestamp: '2025-12-28T17:00:00Z',
      isRead: true,
    },
    {
      id: 'msg-10',
      conversationId: 'conv-3',
      senderId: 'user-1',
      content: 'Absolutely! See you at noon.',
      timestamp: '2025-12-28T17:05:00Z',
      isRead: true,
    },
  ],
  'conv-4': [
    {
      id: 'msg-11',
      conversationId: 'conv-4',
      senderId: 'user-5',
      content: 'The deployment was successful!',
      timestamp: '2025-12-29T07:00:00Z',
      isRead: false,
    },
    {
      id: 'msg-12',
      conversationId: 'conv-4',
      senderId: 'user-5',
      content: 'All systems are running smoothly now.',
      timestamp: '2025-12-29T07:05:00Z',
      isRead: false,
    },
  ],
  'conv-5': [],
};

// Conversations
export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    participants: [currentUser, users[0]],
    lastMessage: messagesData['conv-1'][messagesData['conv-1'].length - 1],
    unreadCount: 1,
    isGroup: false,
  },
  {
    id: 'conv-2',
    participants: [currentUser, users[1]],
    lastMessage: messagesData['conv-2'][messagesData['conv-2'].length - 1],
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: 'conv-3',
    participants: [currentUser, users[2]],
    lastMessage: messagesData['conv-3'][messagesData['conv-3'].length - 1],
    unreadCount: 0,
    isGroup: false,
  },
  {
    id: 'conv-4',
    participants: [currentUser, users[3]],
    lastMessage: messagesData['conv-4'][messagesData['conv-4'].length - 1],
    unreadCount: 2,
    isGroup: false,
  },
  {
    id: 'conv-5',
    participants: [currentUser, users[4]],
    lastMessage: undefined,
    unreadCount: 0,
    isGroup: false,
  },
];
