# Web IM Messaging Enhancements

This document describes the new features implemented for the Web IM application based on the specification in `messaging-enhancements-quote-image-emoji-profile.md`.

## Features Implemented

### 1. Quote (Reply) Messages
**Spec Section:** 5.1 Quote (Reply) UX

- **Reply Action**: Each message shows a Reply button on hover (desktop) or always visible (mobile)
- **Reply Preview Bar**: When replying, shows quoted sender name and content excerpt above the input
- **Cancel Reply**: Clear button to cancel the active reply
- **Quote Block Rendering**: Messages with quotes display a styled block showing:
  - Quoted sender name
  - Text excerpt or image thumbnail indicator
- **Scroll to Original**: Clicking the quote block scrolls to and highlights the original message

### 2. Image Messages
**Spec Section:** 5.2 Image message UX

- **Attach Image Button**: New button in message input area
- **File Picker**: Opens with `accept="image/*"` for PNG, JPG, GIF, WebP
- **Preview Before Send**: Shows thumbnail, filename, size, and remove button
- **5MB Size Limit**: Blocks images over 5MB with error message
- **Image Bubble Rendering**: Displays image with optional caption
- **Click to Open**: Clicking an image opens it in a new tab
- **Conversation Preview**: Shows "🖼️ Image" or "🖼️ Image: caption" in conversation list

### 3. Emoji Sending
**Spec Section:** 5.3 Emoji sending UX

- **Emoji Button**: New button next to text input
- **Emoji Picker Popover**: Grid of 32 common emojis
- **Caret Insertion**: Emoji inserted at cursor position
- **Auto-close**: Picker closes on selection or click outside
- **Mixed Content**: Emojis sent as part of text messages

### 4. Show User Profile
**Spec Section:** 5.4 Show user's profile UX

- **Header Entry Point**: Clicking avatar/name in chat header opens profile
- **Message Entry Point**: Clicking sender avatar/name in message opens their profile
- **Desktop**: Updates ContactPanel content to show selected user
- **Tablet/Mobile**: Switches to contact panel view

## Files Modified

| File | Changes |
|------|---------|
| `src/types/index.ts` | Added `MessageKind`, `MessageImage`, `MessageQuote`, `PendingImage`, `ActiveQuote` types; Extended `Message` interface |
| `src/App.tsx` | Added `selectedProfileUserId` state; Extended `handleSendMessage` for quotes; Added `handleSendImageMessage` and `handleOpenProfile` handlers |
| `src/components/MessageBubble.tsx` | Added quote block rendering, image display, reply action button, sender profile click |
| `src/components/MessageInput.tsx` | Added emoji picker, image attach/preview, reply preview bar, 5MB validation |
| `src/components/ChatWindow.tsx` | Added scroll-to-quote, profile click handlers, message refs for scroll |
| `src/components/ConversationItem.tsx` | Updated last message preview for image messages |
| `src/components/ContactPanel.tsx` | Added `selectedUserId` prop for specific user profile display |

## Backup Files

All modified files have `.backup` versions preserving the original code:
- `src/types/index.ts.backup`
- `src/App.tsx.backup`
- `src/components/MessageBubble.tsx.backup`
- `src/components/MessageInput.tsx.backup`
- `src/components/ChatWindow.tsx.backup`
- `src/components/ConversationItem.tsx.backup`
- `src/components/ContactPanel.tsx.backup`

## Running Validation Tests

### Windows
```batch
run_test.bat
```

### Linux/macOS
```bash
chmod +x run_test.sh
./run_test.sh
```

### Cross-platform (Node.js)
```bash
node auto_test.js
```

Test logs are saved to `logs/ui_test.log`.

## Manual Verification

### Quote Message Test
1. Open a conversation with existing messages
2. Hover over any message → Reply button appears
3. Click Reply → Reply preview bar appears in input
4. Type a message and send
5. New message shows quote block
6. Click quote block → Scrolls to original message

### Image Message Test
1. Click the image attach button (camera icon)
2. Select an image under 5MB
3. Preview shows with filename and size
4. Optionally add a caption
5. Click Send
6. Message bubble shows image with caption
7. Click image → Opens in new tab
8. Conversation list shows "🖼️ Image" preview
9. Try selecting an image over 5MB → Error message appears

### Emoji Test
1. Click emoji button (smiley face icon)
2. Emoji picker popover appears
3. Click any emoji → Inserted at cursor
4. Picker closes after selection
5. Send message → Emoji displays in bubble

### Profile Test
1. Click avatar/name in chat header
2. ContactPanel updates to show that user
3. Click a message sender's avatar/name
4. ContactPanel updates to show that sender
5. On mobile/tablet, these actions switch to contact panel

## Known Limitations

- Images are stored as Data URLs (no backend persistence)
- Object URLs are properly revoked to prevent memory leaks
- Quote scrolling only works for messages in the current loaded list
- Mobile long-press for reply not implemented (using always-visible button instead)

## Regression Checklist

- ✅ Text messaging (Enter to send, Shift+Enter newline)
- ✅ No conversation selected state
- ✅ Unread count behavior
- ✅ Responsive layouts (desktop/tablet/mobile)
