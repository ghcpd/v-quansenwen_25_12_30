# Feature Requirements: Quote / Image / Emoji / User Profile

Date: 2025-12-30

## 1) Goal
Enhance the existing Web IM app to support:
1. Quoted (reply) messages
2. Image messages
3. Emoji sending
4. Showing a user’s profile (from multiple entry points)

This document is written for a mock-data + local state app (no backend). Requirements are **precise** and include **acceptance checklists**.

## 2) Non-Goals / Out of Scope
- No backend, persistence, authentication, message sync, or real-time updates.
- No message edit/delete.
- No reactions (emoji reactions attached to existing messages) — only sending emoji as message content.
- No video/audio/file attachments beyond images.
- No new pages/routes.

## 3) Definitions
- **Message kind**: The payload type of a message (text/image).
- **Quoted message**: A message that references another message as context (reply).
- **Profile view**: The existing right-side Contact panel in desktop; on mobile/tablet it is shown by toggling panels.

## 4) Data Model (TypeScript)
### 4.1 Message model changes
Update `Message` so it can represent text and image messages, and optionally reference a quoted message.

Proposed types (names can vary, fields must be equivalent):

- `Message.kind`: `'text' | 'image'`
- `Message.content`: string
  - For `kind='text'`: required, may include emoji characters.
  - For `kind='image'`: optional caption text (can be empty string).
- `Message.image`: present only when `kind='image'`
  - `url`: string (Data URL or object URL; see 7.3)
  - `mimeType`: string (e.g. `image/png`)
  - `fileName`: string
  - `sizeBytes`: number
  - `width`/`height`: optional numbers
- `Message.quote`: optional object when message is a reply
  - `messageId`: string (ID of quoted message)
  - `senderId`: string (sender of quoted message)
  - `kind`: `'text' | 'image'`
  - `previewText`: optional string (text excerpt for display)
  - `previewImageUrl`: optional string (thumbnail or same image url)

Constraints:
- `quote.messageId` must refer to a message within the same `conversationId`.
- A message can quote **at most one** message.
- Quoting is allowed for both text and image messages.

### 4.2 Conversation last message preview rules
Conversation list shows a preview derived from `Conversation.lastMessage`:
- Text message: first 40 chars of `content` (existing behavior)
- Image message:
  - If caption exists: show `🖼️ Image: {caption}` truncated to 40 chars total.
  - If caption empty: show `🖼️ Image`.

### 4.3 Backward compatibility
Existing mock messages without `kind` should be treated as `kind='text'`.

## 5) UX Requirements (No new pages)
The app currently has 3-column desktop layout and mobile/tablet panel toggles. All new UX must fit within:
- Conversation list
- Chat window
- Contact panel

### 5.1 Quote (Reply) UX
**Entry point**
- Each message bubble provides a **Reply** action.
  - Desktop: visible on hover (preferred) or always visible (acceptable).
  - Mobile: visible on long-press OR always visible as a small icon/button (choose one and keep consistent).

**Composing a reply**
- When the user activates Reply on a message, the input area shows a **reply preview bar** above the textarea:
  - Includes quoted sender name
  - Includes a small excerpt (for text) or an image indicator/thumbnail (for image)
  - Includes a clear “Cancel reply” control

**Sending a reply**
- Sending text or image while a reply is active produces a message with `quote` populated.
- After send, the reply preview bar clears.

**Rendering a quoted message**
- A quoted message displays a quoted block above the main body:
  - Shows quoted sender name
  - For quoted text: show excerpt (truncate to 1–2 lines)
  - For quoted image: show a small thumbnail (or placeholder) and label “Image”
- Clicking the quoted block scrolls to the original message if it is present in the current loaded list.
  - If not found, do nothing (no error UI required).

### 5.2 Image message UX
**Entry point**
- Message input includes an **Attach image** button.

**Selecting an image**
- Opens a file picker limited to images (`accept="image/*"`).
- Supported: PNG, JPG/JPEG, GIF, WebP (browser-supported images).

**Preview before sending**
- After selecting an image, show an inline preview in the input area with:
  - Thumbnail
  - File name and size (human readable)
  - Remove/Cancel image
  - Optional caption text uses the existing textarea (same field)

**Sending an image**
- Clicking Send sends an image message.
- If caption is empty, still allowed.

**Rendering images**
- Image message bubble shows:
  - The image (scaled to fit, preserves aspect ratio)
  - Optional caption beneath (uses existing text styling)
- Clicking the image opens it in a new browser tab/window (simple `target="_blank"`), or uses the browser default behavior.

### 5.3 Emoji sending UX
Emoji support must be usable without installing extra OS keyboards.

**Entry point**
- Message input includes an **Emoji** button.

**Emoji picker**
- Opens a small popover anchored to the emoji button.
- Contains a fixed set of emoji (minimum 24). Suggested categories not required.
- Selecting an emoji inserts it at the current caret position in the textarea.

**Sending emoji**
- Emojis are sent as part of a normal text message (`kind='text'`).
- Mixed content is allowed (text + emoji).

**Keyboard**
- Existing Enter-to-send and Shift+Enter newline behavior remains.

### 5.4 Show user’s profile UX
The app already has a Contact panel (desktop) and a contact toggle button (mobile/tablet).

**New requirement: more entry points**
At minimum, implement **both**:
1. Clicking the avatar/name in the Chat header focuses/opens the profile view for that user.
2. Clicking a sender avatar (or sender name if avatar not shown) in a message bubble opens the profile view for that sender.

**Behavior by layout**
- Desktop (lg+): ContactPanel is already visible; clicking entry points should update the ContactPanel content if needed.
- Tablet/mobile: clicking entry points switches to the contact panel view (same as existing “View contact” button behavior).

## 6) Component/State Responsibilities (Implementation Guidance)
This is guidance to keep implementation consistent with the current structure.

### 6.1 Likely touched components
- `src/types/index.ts`: extend `Message` and supporting types
- `src/App.tsx`:
  - extend `handleSendMessage` to support sending image + quote metadata
  - add new callback(s) to open profile from chat/message
- `src/components/MessageInput.tsx`:
  - emoji button + popover
  - image attach + preview
  - reply preview bar
- `src/components/MessageBubble.tsx`:
  - render quote block
  - render image messages
  - add Reply UI
  - add click-to-profile entry point (avatar/name)
- `src/components/ConversationItem.tsx`:
  - render last message preview for image messages

### 6.2 State (minimum additions)
- `activeQuote`: stores the message being quoted (or its `id` + metadata)
- `pendingImage`: stores selected image file metadata + preview url
- `selectedProfileUserId`: which user is currently shown in ContactPanel (needed for message-sender profile)

## 7) Validation Rules
### 7.1 Quote
- Cannot quote when no conversation selected (should be unreachable).
- If the quoted message is deleted from mock data (not expected), the quote block renders using stored `quote.preview*` fields.

### 7.2 Emoji
- Emoji picker closes after selecting an emoji.
- Clicking outside closes the picker.

### 7.3 Image constraints
- Maximum image size: 5 MB (reject with simple inline message near input or disable send; choose one).
- If the user selects a non-image file, ignore it.
- Image storage:
  - Either Data URL (`FileReader.readAsDataURL`) OR object URL (`URL.createObjectURL`).
  - If object URL is used, it must be revoked when no longer needed to avoid leaks.

## 8) Acceptance Criteria (Easy to Evaluate)
Each checkbox must be demonstrably true in the running app.

### 8.1 Quote message
- [ ] Each message shows a Reply action (hover/long-press/always-visible is acceptable as specified).
- [ ] Clicking Reply shows a reply preview bar in the input with quoted sender + excerpt.
- [ ] Reply preview can be canceled.
- [ ] Sending while reply is active creates a message that renders with a quote block.
- [ ] Quote block shows correct sender and correct preview content.
- [ ] Clicking quote block scrolls to the original message when it exists in view.

Manual test script:
1) Open a conversation with messages.
2) Reply to an earlier message.
3) Verify the new message includes a quote block.
4) Click quote block → original message becomes visible (scroll).

### 8.2 Image message
- [ ] Input has an Attach Image button.
- [ ] Selecting an image shows a preview + file info + remove control.
- [ ] Sending produces an image message bubble with the image displayed.
- [ ] Optional caption appears if typed.
- [ ] Conversation list preview for last message shows `🖼️ Image` (or `🖼️ Image: ...`).
- [ ] Selecting an image > 5MB is blocked (clearly).

Manual test script:
1) Attach a small PNG.
2) Send with and without caption.
3) Confirm message bubble shows image; conversation list shows image preview text.
4) Attach a >5MB image; confirm blocked.

### 8.3 Emoji sending
- [ ] Input has an Emoji button.
- [ ] Clicking opens a picker with at least 24 emoji.
- [ ] Selecting an emoji inserts into textarea at caret position.
- [ ] Sending works and emoji appears in message bubble.

Manual test script:
1) Type “Hello ”, insert 😀, send.
2) Verify bubble shows “Hello 😀”.

### 8.4 Show user’s profile
- [ ] Clicking avatar/name in chat header opens (or focuses) that user’s profile.
- [ ] Clicking sender avatar/name in a message opens that sender’s profile.
- [ ] On mobile/tablet, these actions switch to the contact panel view.

Manual test script:
1) Open a conversation.
2) Click chat header avatar/name → profile view shows that user.
3) Click a message sender avatar/name → profile updates accordingly.

## 9) Regression Checklist
- [ ] Existing text messaging still works (Enter to send; Shift+Enter newline).
- [ ] No conversation selected state still renders correctly.
- [ ] Unread count behavior unchanged (mark as read on open).
- [ ] App remains responsive across desktop/tablet/mobile layouts.