# Web IM - Instant Messaging Application

A modern, responsive instant messaging web application built with React, TypeScript, and Tailwind CSS.

## Project Overview

This is a single-page instant messaging (IM) application that provides a clean, modern chat interface with real-time-like messaging capabilities. The app uses mock data and local state management to simulate a full messaging experience.

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 3** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **pnpm** - Fast, disk space efficient package manager

## Folder Structure

```
web-im/
├── public/
│   └── vite.svg                 # App favicon
├── src/
│   ├── components/              # React components
│   │   ├── Avatar.tsx           # User avatar with status indicator
│   │   ├── ChatWindow.tsx       # Main chat area with messages
│   │   ├── ContactPanel.tsx     # Contact/profile details panel
│   │   ├── ConversationItem.tsx # Single conversation list item
│   │   ├── ConversationList.tsx # Left sidebar with conversations
│   │   ├── MessageBubble.tsx    # Individual message bubble
│   │   └── MessageInput.tsx     # Message input with send button
│   ├── data/
│   │   └── mockData.ts          # Mock users, conversations, messages
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── utils/
│   │   └── helpers.ts           # Utility functions
│   ├── App.tsx                  # Main application component
│   ├── index.css                # Global styles + Tailwind imports
│   └── main.tsx                 # React entry point
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── tsconfig.node.json           # TypeScript config for Node
├── vite.config.ts               # Vite configuration
└── README.md                    # This file
```

## Installation

1. **Prerequisites**: Make sure you have Node.js (v18+) and pnpm installed.

   ```bash
   # Install pnpm if not already installed
   npm install -g pnpm
   ```

2. **Install dependencies**:

   ```bash
   pnpm install
   ```

## How to Run

### Development Mode

```bash
pnpm dev
```

This will start the development server at `http://localhost:5173`

### Production Build

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## Key Features

### Layout
- **3-column layout** (desktop): Conversation list | Chat window | Contact panel
- **2-column layout** (tablet): Conversation list | Chat/Contact toggle
- **Single panel** (mobile): Swipeable panels with navigation

### Conversation List (Left Panel)
- ✅ User avatar with online status indicator
- ✅ Conversation name display
- ✅ Last message preview (truncated)
- ✅ Last message timestamp
- ✅ Unread message count badge
- ✅ Active conversation highlighting
- ✅ Search conversations by name
- ✅ Filter to show unread only

### Chat Window (Middle Panel)
- ✅ Chat header with contact name and status
- ✅ Scrollable message list
- ✅ Message bubbles (self vs others)
- ✅ Message timestamps
- ✅ Read/unread indicators (✓/✓✓)
- ✅ Auto-scroll to latest message

### Message Input
- ✅ Text input with send button
- ✅ Enter to send (Shift+Enter for new line)
- ✅ Disabled state when no conversation selected

### Contact Panel (Right Panel)
- ✅ User profile display
- ✅ Online status indicator
- ✅ Quick action buttons (call, video, files)
- ✅ Contact information

### Empty States
- ✅ No conversations
- ✅ No messages in conversation
- ✅ No search results
- ✅ No conversation selected

### Interactions
- ✅ Select conversation to open chat
- ✅ Send messages (added to local state)
- ✅ Mark as read when opening conversation
- ✅ Search/filter conversations
- ✅ Responsive panel navigation (mobile/tablet)

## Known Limitations

1. **No backend/persistence** - All data is mock data stored in React state. Refreshing the page resets to initial data.
2. **No real-time updates** - Messages are only added locally; no WebSocket or polling implementation.
3. **No user authentication** - Current user is hardcoded in mock data.
4. **No file/media sharing** - Only text messages are supported.
5. **No message editing/deletion** - Messages cannot be modified after sending.
6. **No typing indicators** - No real-time typing status.
7. **Quick action buttons are UI-only** - Call/video/files buttons don't have functionality.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
