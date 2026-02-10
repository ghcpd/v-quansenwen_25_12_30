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
