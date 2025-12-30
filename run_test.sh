#!/bin/bash

# UI Feature Validation Test Script
# Tests for messaging-enhancements-quote-image-emoji-profile features

echo "=========================================="
echo "UI Feature Validation Test"
echo "Project: Claude-Opus-4.5 Web IM"
echo "Date: $(date)"
echo "=========================================="
echo ""

PASS_COUNT=0
FAIL_COUNT=0

# Function to check if a pattern exists in a file
check_pattern() {
    local file=$1
    local pattern=$2
    local description=$3
    
    if grep -q "$pattern" "$file" 2>/dev/null; then
        echo "[PASS] $description"
        ((PASS_COUNT++))
        return 0
    else
        echo "[FAIL] $description"
        ((FAIL_COUNT++))
        return 1
    fi
}

# Function to check if file exists
check_file() {
    local file=$1
    local description=$2
    
    if [ -f "$file" ]; then
        echo "[PASS] $description"
        ((PASS_COUNT++))
        return 0
    else
        echo "[FAIL] $description"
        ((FAIL_COUNT++))
        return 1
    fi
}

echo "--- Checking Feature 1: Quote (Reply) Messages ---"

# Check types
check_pattern "src/types/index.ts" "MessageQuote" "MessageQuote type defined"
check_pattern "src/types/index.ts" "ActiveQuote" "ActiveQuote type defined"
check_pattern "src/types/index.ts" "quote.*messageId" "Quote has messageId field"

# Check MessageBubble for quote
check_pattern "src/components/MessageBubble.tsx" "onReply" "MessageBubble has onReply prop"
check_pattern "src/components/MessageBubble.tsx" "handleQuoteClick" "MessageBubble handles quote click"
check_pattern "src/components/MessageBubble.tsx" "Reply" "Reply action present"

# Check MessageInput for reply preview
check_pattern "src/components/MessageInput.tsx" "activeQuote" "MessageInput has activeQuote prop"
check_pattern "src/components/MessageInput.tsx" "onCancelQuote" "MessageInput has cancel quote handler"
check_pattern "src/components/MessageInput.tsx" "Replying to" "Reply preview bar text"

# Check ChatWindow for scroll to quote
check_pattern "src/components/ChatWindow.tsx" "handleClickQuote" "ChatWindow handles click quote"
check_pattern "src/components/ChatWindow.tsx" "scrollIntoView" "Scroll to quoted message implemented"

echo ""
echo "--- Checking Feature 2: Image Messages ---"

# Check types
check_pattern "src/types/index.ts" "MessageImage" "MessageImage type defined"
check_pattern "src/types/index.ts" "PendingImage" "PendingImage type defined"
check_pattern "src/types/index.ts" "kind.*'text'.*'image'" "Message kind type defined"

# Check MessageInput for image attach
check_pattern "src/components/MessageInput.tsx" "Attach image" "Attach image button title"
check_pattern "src/components/MessageInput.tsx" "accept=\"image/\*\"" "File input accepts images only"
check_pattern "src/components/MessageInput.tsx" "MAX_IMAGE_SIZE" "Max image size constant defined"
check_pattern "src/components/MessageInput.tsx" "5.*1024.*1024" "5MB size limit"

# Check MessageBubble for image rendering
check_pattern "src/components/MessageBubble.tsx" "isImageMessage" "Image message detection"
check_pattern "src/components/MessageBubble.tsx" "message.image" "Image message rendering"

# Check ConversationItem for image preview
check_pattern "src/components/ConversationItem.tsx" "🖼️ Image" "Image message preview text"

echo ""
echo "--- Checking Feature 3: Emoji Sending ---"

# Check MessageInput for emoji
check_pattern "src/components/MessageInput.tsx" "EMOJI_LIST" "Emoji list defined"
check_pattern "src/components/MessageInput.tsx" "showEmojiPicker" "Emoji picker state"
check_pattern "src/components/MessageInput.tsx" "handleEmojiSelect" "Emoji selection handler"
check_pattern "src/components/MessageInput.tsx" "😀" "Contains emoji characters"

echo ""
echo "--- Checking Feature 4: Show User Profile ---"

# Check ChatWindow for profile entry
check_pattern "src/components/ChatWindow.tsx" "onOpenProfile" "ChatWindow has onOpenProfile prop"
check_pattern "src/components/ChatWindow.tsx" "handleHeaderProfileClick" "Header profile click handler"
check_pattern "src/components/ChatWindow.tsx" "cursor-pointer" "Clickable header elements"

# Check MessageBubble for sender profile
check_pattern "src/components/MessageBubble.tsx" "onClickSenderProfile" "MessageBubble has sender profile click prop"
check_pattern "src/components/MessageBubble.tsx" "handleSenderClick" "Sender click handler"

# Check ContactPanel for selected user
check_pattern "src/components/ContactPanel.tsx" "selectedUserId" "ContactPanel has selectedUserId prop"
check_pattern "src/components/ContactPanel.tsx" "displayUser" "Display user logic"

# Check App for profile state
check_pattern "src/App.tsx" "selectedProfileUserId" "App has selectedProfileUserId state"
check_pattern "src/App.tsx" "handleOpenProfile" "App has open profile handler"

echo ""
echo "--- Checking Regression Prevention ---"

# Check existing functionality preserved
check_pattern "src/components/MessageInput.tsx" "Enter.*send.*Shift.*Enter" "Enter/Shift+Enter behavior documented"
check_pattern "src/components/ChatWindow.tsx" "No messages yet" "Empty state preserved"
check_pattern "src/App.tsx" "unreadCount.*0" "Unread count reset logic"
check_pattern "src/App.tsx" "isRead.*true" "Mark as read logic"

echo ""
echo "--- Checking Backup Files ---"

check_file "src/types/index.ts.backup" "types/index.ts backup exists"
check_file "src/App.tsx.backup" "App.tsx backup exists"
check_file "src/components/MessageBubble.tsx.backup" "MessageBubble.tsx backup exists"
check_file "src/components/MessageInput.tsx.backup" "MessageInput.tsx backup exists"
check_file "src/components/ChatWindow.tsx.backup" "ChatWindow.tsx backup exists"
check_file "src/components/ConversationItem.tsx.backup" "ConversationItem.tsx backup exists"
check_file "src/components/ContactPanel.tsx.backup" "ContactPanel.tsx backup exists"

echo ""
echo "=========================================="
echo "Test Summary"
echo "=========================================="
echo "Passed: $PASS_COUNT"
echo "Failed: $FAIL_COUNT"
echo ""

if [ $FAIL_COUNT -eq 0 ]; then
    echo "RESULT: ALL TESTS PASSED ✓"
    exit 0
else
    echo "RESULT: SOME TESTS FAILED ✗"
    exit 1
fi
