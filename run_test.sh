#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

errors=0

check(){
  local file="$1"; local pattern="$2"; local label="$3"
  if ! grep -q "$pattern" "$file"; then
    echo "[FAIL] $label ($file)"
    errors=$((errors+1))
  fi
}

affirm(){
  local file="$1"; local pattern="$2"; local label="$3"
  if grep -q "$pattern" "$file"; then
    echo "[FAIL] Unexpected: $label ($file)"
    errors=$((errors+1))
  fi
}

# Quote / reply
check "src/components/MessageBubble.tsx" "onQuoteNavigate" "Quote navigation handler present"
check "src/components/MessageInput.tsx" "Replying to" "Reply preview bar"

# Image messaging
check "src/components/MessageInput.tsx" "accept=\"image/*\"" "Image picker accept filter"
check "src/components/MessageInput.tsx" "5MB or smaller" "Image size guard text"
check "src/components/MessageBubble.tsx" "className=\"rounded-xl max-h-72" "Image bubble rendering"
check "src/components/ConversationItem.tsx" "Image" "Image-aware last message preview"

# Emoji picker
check "src/components/MessageInput.tsx" "EMOJIS" "Emoji list present"

# Profile entry points
check "src/App.tsx" "handleOpenProfile" "Profile open handler"
check "src/components/ContactPanel.tsx" "selectedProfileUserId" "Contact panel accepts selected profile"

# Regression guard: ensure Enter key handler still present
check "src/components/MessageInput.tsx" "onKeyDown" "Enter-to-send still wired"

if [ "$errors" -gt 0 ]; then
  echo "Validation completed with $errors failure(s)."
  exit 1
fi

echo "All validation checks passed."
