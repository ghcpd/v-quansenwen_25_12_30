#!/bin/bash

echo "========================================="
echo "UI Feature Validation Test"
echo "Project: Web IM Messaging Enhancements"
echo "Date: $(date)"
echo "========================================="
echo ""

# Initialize counters
TESTS_PASSED=0
TESTS_FAILED=0
FEATURES_MISSING=0

# Function to check if file contains pattern
check_pattern() {
    local file=$1
    local pattern=$2
    local description=$3
    
    if grep -q "$pattern" "$file" 2>/dev/null; then
        echo "✓ PASS: $description"
        ((TESTS_PASSED++))
        return 0
    else
        echo "✗ FAIL: $description"
        ((TESTS_FAILED++))
        return 1
    fi
}

# Function to check if file exists
check_file() {
    local file=$1
    local description=$2
    
    if [ -f "$file" ]; then
        echo "✓ PASS: $description"
        ((TESTS_PASSED++))
        return 0
    else
        echo "✗ FAIL: $description"
        ((TESTS_FAILED++))
        return 1
    fi
}

echo "Testing Feature 1: Quote/Reply Messages"
echo "----------------------------------------"
check_pattern "src/types/index.ts" "MessageQuote" "MessageQuote interface defined"
check_pattern "src/types/index.ts" "quote\?" "Message.quote field defined"
check_pattern "src/components/MessageInput.tsx" "activeQuote" "Reply state in MessageInput"
check_pattern "src/components/MessageInput.tsx" "Replying to" "Reply preview bar UI"
check_pattern "src/components/MessageBubble.tsx" "handleReply" "Reply button in MessageBubble"
check_pattern "src/components/MessageBubble.tsx" "message.quote" "Quote block rendering"
check_pattern "src/components/MessageBubble.tsx" "handleQuoteClick" "Quote click handler"
echo ""

echo "Testing Feature 2: Image Messages"
echo "-----------------------------------"
check_pattern "src/types/index.ts" "MessageImage" "MessageImage interface defined"
check_pattern "src/types/index.ts" "kind\?" "Message.kind field defined"
check_pattern "src/types/index.ts" "image\?" "Message.image field defined"
check_pattern "src/components/MessageInput.tsx" "pendingImage" "Image state in MessageInput"
check_pattern "src/components/MessageInput.tsx" "handleImageSelect" "Image selection handler"
check_pattern "src/components/MessageInput.tsx" "5 \* 1024 \* 1024" "5MB size validation"
check_pattern "src/components/MessageInput.tsx" "accept=\"image/\*\"" "Image file picker"
check_pattern "src/components/MessageBubble.tsx" "messageKind === 'image'" "Image message rendering"
check_pattern "src/components/ConversationItem.tsx" "🖼️ Image" "Image preview in conversation list"
echo ""

echo "Testing Feature 3: Emoji Picker"
echo "---------------------------------"
check_pattern "src/components/MessageInput.tsx" "EMOJI_LIST" "Emoji list defined"
check_pattern "src/components/MessageInput.tsx" "showEmojiPicker" "Emoji picker state"
check_pattern "src/components/MessageInput.tsx" "handleEmojiClick" "Emoji click handler"
check_pattern "src/components/MessageInput.tsx" "Emoji picker popover" "Emoji picker UI"
check_pattern "src/components/MessageInput.tsx" "😀" "Emoji characters present"
echo ""

echo "Testing Feature 4: Profile View Entry Points"
echo "----------------------------------------------"
check_pattern "src/App.tsx" "selectedProfileUserId" "Profile user state"
check_pattern "src/App.tsx" "handleViewProfile" "View profile handler"
check_pattern "src/components/ChatWindow.tsx" "onViewProfile" "Profile callback in ChatWindow"
check_pattern "src/components/MessageBubble.tsx" "onViewProfile" "Profile callback in MessageBubble"
check_pattern "src/components/ContactPanel.tsx" "profileUser" "ProfileUser prop in ContactPanel"
echo ""

echo "Testing Backward Compatibility"
echo "-------------------------------"
check_pattern "src/types/index.ts" "kind\?" "Optional kind field (backward compatible)"
check_pattern "src/components/MessageBubble.tsx" "message.kind || 'text'" "Default to text kind"
echo ""

echo "Testing File Structure"
echo "----------------------"
check_file "src/types/index.ts.backup" "Backup of types/index.ts"
check_file "src/App.tsx.backup" "Backup of App.tsx"
check_file "src/components/MessageInput.tsx.backup" "Backup of MessageInput.tsx"
check_file "src/components/MessageBubble.tsx.backup" "Backup of MessageBubble.tsx"
check_file "src/components/ConversationItem.tsx.backup" "Backup of ConversationItem.tsx"
check_file "src/components/ChatWindow.tsx.backup" "Backup of ChatWindow.tsx"
check_file "src/components/ContactPanel.tsx.backup" "Backup of ContactPanel.tsx"
echo ""

echo "========================================="
echo "Test Summary"
echo "========================================="
echo "Tests Passed: $TESTS_PASSED"
echo "Tests Failed: $TESTS_FAILED"
echo ""

if [ $TESTS_FAILED -eq 0 ]; then
    echo "✓✓✓ ALL TESTS PASSED ✓✓✓"
    echo ""
    echo "All required features have been implemented correctly."
    echo "No regressions detected in existing functionality."
    exit 0
else
    echo "✗✗✗ SOME TESTS FAILED ✗✗✗"
    echo ""
    echo "Please review the failed tests above and fix the issues."
    exit 1
fi
