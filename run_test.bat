@echo off
REM UI Feature Validation Test Script
REM Tests for messaging-enhancements-quote-image-emoji-profile features

echo ==========================================
echo UI Feature Validation Test
echo Project: Claude-Opus-4.5 Web IM
echo Date: %date% %time%
echo ==========================================
echo.

set PASS_COUNT=0
set FAIL_COUNT=0

echo --- Checking Feature 1: Quote (Reply) Messages ---

REM Check types
findstr /C:"MessageQuote" src\types\index.ts >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] MessageQuote type defined
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageQuote type defined
    set /a FAIL_COUNT+=1
)

findstr /C:"ActiveQuote" src\types\index.ts >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] ActiveQuote type defined
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] ActiveQuote type defined
    set /a FAIL_COUNT+=1
)

findstr /C:"onReply" src\components\MessageBubble.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] MessageBubble has onReply prop
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageBubble has onReply prop
    set /a FAIL_COUNT+=1
)

findstr /C:"handleQuoteClick" src\components\MessageBubble.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] MessageBubble handles quote click
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageBubble handles quote click
    set /a FAIL_COUNT+=1
)

findstr /C:"activeQuote" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] MessageInput has activeQuote prop
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageInput has activeQuote prop
    set /a FAIL_COUNT+=1
)

findstr /C:"Replying to" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Reply preview bar text
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Reply preview bar text
    set /a FAIL_COUNT+=1
)

findstr /C:"scrollIntoView" src\components\ChatWindow.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Scroll to quoted message implemented
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Scroll to quoted message implemented
    set /a FAIL_COUNT+=1
)

echo.
echo --- Checking Feature 2: Image Messages ---

findstr /C:"MessageImage" src\types\index.ts >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] MessageImage type defined
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageImage type defined
    set /a FAIL_COUNT+=1
)

findstr /C:"PendingImage" src\types\index.ts >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] PendingImage type defined
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] PendingImage type defined
    set /a FAIL_COUNT+=1
)

findstr /C:"Attach image" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Attach image button title
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Attach image button title
    set /a FAIL_COUNT+=1
)

findstr /C:"MAX_IMAGE_SIZE" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Max image size constant defined
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Max image size constant defined
    set /a FAIL_COUNT+=1
)

findstr /C:"isImageMessage" src\components\MessageBubble.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Image message detection
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Image message detection
    set /a FAIL_COUNT+=1
)

findstr /C:"Image" src\components\ConversationItem.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Image message preview text
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Image message preview text
    set /a FAIL_COUNT+=1
)

echo.
echo --- Checking Feature 3: Emoji Sending ---

findstr /C:"EMOJI_LIST" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Emoji list defined
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Emoji list defined
    set /a FAIL_COUNT+=1
)

findstr /C:"showEmojiPicker" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Emoji picker state
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Emoji picker state
    set /a FAIL_COUNT+=1
)

findstr /C:"handleEmojiSelect" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Emoji selection handler
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Emoji selection handler
    set /a FAIL_COUNT+=1
)

echo.
echo --- Checking Feature 4: Show User Profile ---

findstr /C:"onOpenProfile" src\components\ChatWindow.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] ChatWindow has onOpenProfile prop
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] ChatWindow has onOpenProfile prop
    set /a FAIL_COUNT+=1
)

findstr /C:"handleHeaderProfileClick" src\components\ChatWindow.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Header profile click handler
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Header profile click handler
    set /a FAIL_COUNT+=1
)

findstr /C:"onClickSenderProfile" src\components\MessageBubble.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] MessageBubble has sender profile click prop
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageBubble has sender profile click prop
    set /a FAIL_COUNT+=1
)

findstr /C:"selectedUserId" src\components\ContactPanel.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] ContactPanel has selectedUserId prop
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] ContactPanel has selectedUserId prop
    set /a FAIL_COUNT+=1
)

findstr /C:"selectedProfileUserId" src\App.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] App has selectedProfileUserId state
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] App has selectedProfileUserId state
    set /a FAIL_COUNT+=1
)

echo.
echo --- Checking Regression Prevention ---

findstr /C:"Enter to send" src\components\MessageInput.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Enter/Shift+Enter behavior documented
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Enter/Shift+Enter behavior documented
    set /a FAIL_COUNT+=1
)

findstr /C:"No messages yet" src\components\ChatWindow.tsx >nul 2>&1
if %errorlevel% equ 0 (
    echo [PASS] Empty state preserved
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] Empty state preserved
    set /a FAIL_COUNT+=1
)

echo.
echo --- Checking Backup Files ---

if exist "src\types\index.ts.backup" (
    echo [PASS] types/index.ts backup exists
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] types/index.ts backup exists
    set /a FAIL_COUNT+=1
)

if exist "src\App.tsx.backup" (
    echo [PASS] App.tsx backup exists
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] App.tsx backup exists
    set /a FAIL_COUNT+=1
)

if exist "src\components\MessageBubble.tsx.backup" (
    echo [PASS] MessageBubble.tsx backup exists
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageBubble.tsx backup exists
    set /a FAIL_COUNT+=1
)

if exist "src\components\MessageInput.tsx.backup" (
    echo [PASS] MessageInput.tsx backup exists
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] MessageInput.tsx backup exists
    set /a FAIL_COUNT+=1
)

if exist "src\components\ChatWindow.tsx.backup" (
    echo [PASS] ChatWindow.tsx backup exists
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] ChatWindow.tsx backup exists
    set /a FAIL_COUNT+=1
)

if exist "src\components\ConversationItem.tsx.backup" (
    echo [PASS] ConversationItem.tsx backup exists
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] ConversationItem.tsx backup exists
    set /a FAIL_COUNT+=1
)

if exist "src\components\ContactPanel.tsx.backup" (
    echo [PASS] ContactPanel.tsx backup exists
    set /a PASS_COUNT+=1
) else (
    echo [FAIL] ContactPanel.tsx backup exists
    set /a FAIL_COUNT+=1
)

echo.
echo ==========================================
echo Test Summary
echo ==========================================
echo Passed: %PASS_COUNT%
echo Failed: %FAIL_COUNT%
echo.

if %FAIL_COUNT% equ 0 (
    echo RESULT: ALL TESTS PASSED
    exit /b 0
) else (
    echo RESULT: SOME TESTS FAILED
    exit /b 1
)
