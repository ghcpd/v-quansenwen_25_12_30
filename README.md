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
- ✅ Quoted replies with scroll-back
- ✅ Image messages with captions and previews
- ✅ Inline emoji picker and insertion
- ✅ Contact/profile view from chat header and message avatars

### Message Input
- ✅ Text input with send button
- ✅ Emoji picker with 24+ emoji and caret insertion
- ✅ Image attachment with preview, caption, and 5MB guard
- ✅ Reply preview bar with cancel control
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
4. **Limited media sharing** - Only inline images are supported (no video/audio/files).
5. **No message editing/deletion** - Messages cannot be modified after sending.
6. **No typing indicators** - No real-time typing status.
7. **Quick action buttons are UI-only** - Call/video/files buttons don't have functionality.

## Enhancements (messaging-enhancements-quote-image-emoji-profile.md)

- Quoted replies: per-message Reply action, reply preview bar, quoted blocks with scroll-to-original.
- Image messages: attach, preview (name/size), optional caption, send, and open in new tab; conversation preview shows image label.
- Emoji sending: emoji launcher with 24+ emoji and outside-click close.
- Profile entry points: chat header and message avatars/names focus the Contact panel (desktop/tablet/mobile aware).

## Modified Files

- src/types/index.ts
- src/utils/helpers.ts
- src/App.tsx
- src/components/ChatWindow.tsx
- src/components/MessageInput.tsx
- src/components/MessageBubble.tsx
- src/components/ConversationItem.tsx
- src/components/ContactPanel.tsx
- README.md
- feature_report.json
- run_test.sh / run_test.bat / auto_test.js

## Validation

Run automated checks:

- Linux/macOS: `./run_test.sh`
- Windows: `run_test.bat`
- Cross-platform wrapper: `node auto_test.js`

## Manual Verification

- Reply: use Reply on any message, confirm preview bar, send, and click quoted block to scroll to original.
- Image: attach PNG/JPG/WebP <=5MB, confirm inline preview, send with/without caption, open image in new tab; ensure >5MB is rejected.
- Emoji: open emoji picker, insert emoji mid-text, send message showing emoji.
- Profile: click chat header avatar/name and any message avatar/name to load that user in the Contact panel; on mobile/tablet, ensure contact view shows after click.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
