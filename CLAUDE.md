# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MapFinder is a full-stack AI-powered chat application with integrated map visualization. Users chat with GPT-4o, which can identify geographical locations mentioned in conversations and display them on an interactive Leaflet map.

## Architecture

Two-tier client-server application:
- **Client**: React 19 + TypeScript + Vite (port 5173)
- **Server**: Express + TypeScript (port 3000)

The Vite dev server proxies `/api/*` requests to the Express backend.

## Development Commands

### Client (`client/`)
```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # Compile TypeScript and bundle
npm run lint     # Run ESLint
```

### Server (`server/`)
```bash
npm run dev      # Run with ts-node (development)
npm run build    # Compile TypeScript to dist/
npm start        # Run compiled JavaScript (production)
```

Start both dev servers together for local development.

## Environment Setup

Server requires `.env` file with:
```
PORT=3000
OPENAI_API_KEY=sk-proj-...
```

## Key Files

- `client/src/App.tsx` - Main UI layout with resizable three-panel design
- `client/src/components/ChatInterface.tsx` - Message display and input
- `client/src/components/MapPanel.tsx` - Leaflet map with location markers
- `client/src/services/api.ts` - Axios HTTP client for backend
- `server/src/routes/chatRoutes.ts` - API endpoints (POST /chat, GET /history, DELETE /history/:id)
- `server/src/services/openaiService.ts` - OpenAI GPT-4o integration with JSON mode
- `server/src/services/storageService.ts` - File-based JSON persistence

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/chat` - Send message, get AI response with optional location
- `GET /api/history` - Get all chat sessions
- `DELETE /api/history/:id` - Delete a session

## Data Flow

1. User sends message via ChatInterface
2. Request goes to Express `/api/chat` endpoint
3. OpenAI service queries GPT-4o with JSON mode enabled
4. Response includes `content` (text) and optional `location` (lat/lng/name)
5. Location data triggers map update via MapPanel

## Data Models

Shared types between client (`client/src/types/index.ts`) and server (`server/src/types.ts`):
- `ChatSession` - Contains id, title, messages array, lastUpdated
- `LocationData` - Contains lat, lng, name, optional zoom
- `OpenAIResponse` - Contains content string and optional location

## Storage

Chat history persists to `server/data/history.json` (no database). Sessions are stored as full conversation arrays.

## Styling

Dark mode only. CSS variables in `client/src/index.css` define the color scheme. Uses glassmorphism aesthetic with `backdrop-filter: blur()`.
