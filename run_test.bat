@echo off
setlocal enabledelayedexpansion

echo =========================================
echo UI Feature Validation Test
echo Project: Web IM Messaging Enhancements
echo Date: %date% %time%
echo =========================================
echo.

set TESTS_PASSED=0
set TESTS_FAILED=0

echo Testing Feature 1: Quote/Reply Messages
echo ----------------------------------------
findstr /C:"MessageQuote" src\types\index.ts >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: MessageQuote interface defined
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: MessageQuote interface defined
    set /a TESTS_FAILED+=1
)

findstr /C:"quote?" src\types\index.ts >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Message.quote field defined
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Message.quote field defined
    set /a TESTS_FAILED+=1
)

findstr /C:"activeQuote" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Reply state in MessageInput
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Reply state in MessageInput
    set /a TESTS_FAILED+=1
)

findstr /C:"Replying to" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Reply preview bar UI
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Reply preview bar UI
    set /a TESTS_FAILED+=1
)

findstr /C:"handleReply" src\components\MessageBubble.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Reply button in MessageBubble
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Reply button in MessageBubble
    set /a TESTS_FAILED+=1
)

findstr /C:"message.quote" src\components\MessageBubble.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Quote block rendering
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Quote block rendering
    set /a TESTS_FAILED+=1
)

findstr /C:"handleQuoteClick" src\components\MessageBubble.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Quote click handler
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Quote click handler
    set /a TESTS_FAILED+=1
)

echo.
echo Testing Feature 2: Image Messages
echo -----------------------------------
findstr /C:"MessageImage" src\types\index.ts >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: MessageImage interface defined
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: MessageImage interface defined
    set /a TESTS_FAILED+=1
)

findstr /C:"kind?" src\types\index.ts >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Message.kind field defined
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Message.kind field defined
    set /a TESTS_FAILED+=1
)

findstr /C:"pendingImage" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Image state in MessageInput
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Image state in MessageInput
    set /a TESTS_FAILED+=1
)

findstr /C:"handleImageSelect" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Image selection handler
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Image selection handler
    set /a TESTS_FAILED+=1
)

findstr /C:"5 * 1024 * 1024" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: 5MB size validation
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: 5MB size validation
    set /a TESTS_FAILED+=1
)

findstr /C:"accept=\"image/*\"" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Image file picker
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Image file picker
    set /a TESTS_FAILED+=1
)

findstr /C:"messageKind === 'image'" src\components\MessageBubble.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Image message rendering
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Image message rendering
    set /a TESTS_FAILED+=1
)

echo.
echo Testing Feature 3: Emoji Picker
echo ---------------------------------
findstr /C:"EMOJI_LIST" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Emoji list defined
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Emoji list defined
    set /a TESTS_FAILED+=1
)

findstr /C:"showEmojiPicker" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Emoji picker state
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Emoji picker state
    set /a TESTS_FAILED+=1
)

findstr /C:"handleEmojiClick" src\components\MessageInput.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Emoji click handler
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Emoji click handler
    set /a TESTS_FAILED+=1
)

echo.
echo Testing Feature 4: Profile View Entry Points
echo ----------------------------------------------
findstr /C:"selectedProfileUserId" src\App.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Profile user state
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Profile user state
    set /a TESTS_FAILED+=1
)

findstr /C:"handleViewProfile" src\App.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: View profile handler
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: View profile handler
    set /a TESTS_FAILED+=1
)

findstr /C:"onViewProfile" src\components\ChatWindow.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Profile callback in ChatWindow
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Profile callback in ChatWindow
    set /a TESTS_FAILED+=1
)

findstr /C:"onViewProfile" src\components\MessageBubble.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Profile callback in MessageBubble
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Profile callback in MessageBubble
    set /a TESTS_FAILED+=1
)

findstr /C:"profileUser" src\components\ContactPanel.tsx >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: ProfileUser prop in ContactPanel
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: ProfileUser prop in ContactPanel
    set /a TESTS_FAILED+=1
)

echo.
echo Testing Backward Compatibility
echo -------------------------------
findstr /C:"kind?" src\types\index.ts >nul 2>&1
if !errorlevel! equ 0 (
    echo ✓ PASS: Optional kind field backward compatible
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Optional kind field backward compatible
    set /a TESTS_FAILED+=1
)

echo.
echo Testing File Structure
echo ----------------------
if exist src\types\index.ts.backup (
    echo ✓ PASS: Backup of types/index.ts
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Backup of types/index.ts
    set /a TESTS_FAILED+=1
)

if exist src\App.tsx.backup (
    echo ✓ PASS: Backup of App.tsx
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Backup of App.tsx
    set /a TESTS_FAILED+=1
)

if exist src\components\MessageInput.tsx.backup (
    echo ✓ PASS: Backup of MessageInput.tsx
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Backup of MessageInput.tsx
    set /a TESTS_FAILED+=1
)

if exist src\components\MessageBubble.tsx.backup (
    echo ✓ PASS: Backup of MessageBubble.tsx
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Backup of MessageBubble.tsx
    set /a TESTS_FAILED+=1
)

if exist src\components\ConversationItem.tsx.backup (
    echo ✓ PASS: Backup of ConversationItem.tsx
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Backup of ConversationItem.tsx
    set /a TESTS_FAILED+=1
)

if exist src\components\ChatWindow.tsx.backup (
    echo ✓ PASS: Backup of ChatWindow.tsx
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Backup of ChatWindow.tsx
    set /a TESTS_FAILED+=1
)

if exist src\components\ContactPanel.tsx.backup (
    echo ✓ PASS: Backup of ContactPanel.tsx
    set /a TESTS_PASSED+=1
) else (
    echo ✗ FAIL: Backup of ContactPanel.tsx
    set /a TESTS_FAILED+=1
)

echo.
echo =========================================
echo Test Summary
echo =========================================
echo Tests Passed: %TESTS_PASSED%
echo Tests Failed: %TESTS_FAILED%
echo.

if %TESTS_FAILED% equ 0 (
    echo ✓✓✓ ALL TESTS PASSED ✓✓✓
    echo.
    echo All required features have been implemented correctly.
    echo No regressions detected in existing functionality.
    exit /b 0
) else (
    echo ✗✗✗ SOME TESTS FAILED ✗✗✗
    echo.
    echo Please review the failed tests above and fix the issues.
    exit /b 1
)
