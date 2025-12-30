import { Conversation, User } from '../types';
import Avatar from './Avatar';

interface ContactPanelProps {
  conversation: Conversation | null;
  currentUser: User;
  selectedUserId?: string | null; // New prop for specific user profile
}

export default function ContactPanel({ conversation, currentUser, selectedUserId }: ContactPanelProps) {
  if (!conversation) {
    return (
      <div className="flex flex-col h-full bg-white border-l border-gray-200 items-center justify-center p-4">
        <svg
          className="w-16 h-16 text-gray-300 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <p className="text-gray-500 font-medium text-center">No contact selected</p>
        <p className="text-gray-400 text-sm mt-1 text-center">
          Select a conversation to view contact details
        </p>
      </div>
    );
  }

  // Find the user to display - either selectedUserId or default to other participant
  let displayUser: User | undefined;
  
  if (selectedUserId) {
    displayUser = conversation.participants.find(p => p.id === selectedUserId);
  }
  
  // Fallback to other participant if selectedUserId not found or not provided
  if (!displayUser) {
    displayUser = conversation.participants.find(p => p.id !== currentUser.id);
  }

  if (!displayUser) {
    return null;
  }

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500',
  };

  const statusText = {
    online: 'Online',
    offline: 'Offline',
    away: 'Away',
    busy: 'Busy',
  };

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="font-semibold text-gray-900">Contact Info</h2>
      </div>

      {/* Profile section */}
      <div className="flex flex-col items-center p-6">
        <Avatar user={displayUser} size="lg" />
        <h3 className="mt-4 text-lg font-semibold text-gray-900">
          {displayUser.name}
        </h3>
        <div className="flex items-center gap-2 mt-2">
          <span
            className={`w-2 h-2 rounded-full ${statusColors[displayUser.status]}`}
          />
          <span className="text-sm text-gray-500">
            {statusText[displayUser.status]}
          </span>
        </div>
        {displayUser.lastSeen && displayUser.status === 'offline' && (
          <p className="text-xs text-gray-400 mt-1">
            Last seen {displayUser.lastSeen}
          </p>
        )}
      </div>

      {/* Quick actions */}
      <div className="px-4 py-3 border-t border-gray-100">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Quick Actions
        </h4>
        <div className="space-y-2">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            <span className="text-sm">Voice call</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm">Video call</span>
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            <svg
              className="w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
              />
            </svg>
            <span className="text-sm">Shared files</span>
          </button>
        </div>
      </div>

      {/* Info section */}
      <div className="px-4 py-3 border-t border-gray-100">
        <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          About
        </h4>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-400">Email</p>
            <p className="text-sm text-gray-700">
              {displayUser.name.toLowerCase().replace(' ', '.')}@example.com
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Phone</p>
            <p className="text-sm text-gray-700">+1 (555) 123-4567</p>
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="mt-auto px-4 py-4 border-t border-gray-100">
        <button className="w-full flex items-center justify-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
            />
          </svg>
          <span className="text-sm font-medium">Block contact</span>
        </button>
      </div>
    </div>
  );
}
