# ARCHITECTURE.md

## Project Architecture

This project uses **Expo Router + Feature-Based Architecture**.

Expo Router handles routing through the `app/` directory, while business logic, shared UI, API clients, stores, and reusable utilities live outside of routing folders.

---

## Core Idea

app/       → routes, layouts, navigation flow  
features/  → business logic by domain  
shared/    → reusable UI, hooks, libs, constants  

---

## Folder Structure

app/  
  _layout.tsx              # Root layout / global navigation stack  

  index.tsx                # Public Home page "/"  

  (auth)/  
    login.tsx              # "/login"  
    register.tsx           # "/register"  
    _layout.tsx            # Auth layout  

  (app)/  
    _layout.tsx            # Protected app layout  
    chat/  
      index.tsx            # "/chat"  
    profile/  
      index.tsx            # "/profile"  

  modal.tsx                # Global modal route if needed  


features/  
  auth/  
    api.ts                 # Auth API requests  
    store.ts               # Auth state  
    types.ts               # Auth types  

  chat/  
    api.ts                 # Chat REST API  
    ws.ts                  # Chat WebSocket logic  
    store.ts               # Chat state  
    types.ts               # Chat types  
    components/  
      MessageBubble.tsx  
      ChatInput.tsx  


shared/  
  ui/  
    Button.tsx  
    Input.tsx  
    Modal.tsx  
    ScreenLayout.tsx  

  hooks/  
    useAuth.ts  
    useWs.ts  

  lib/  
    apiClient.ts  
    storage.ts  
    websocket.ts  

  constants/  
    routes.ts  
    config.ts  

---

## Routing Rules

Expo Router uses files as routes.

app/index.tsx               → "/"  
app/(auth)/login.tsx        → "/login"  
app/(auth)/register.tsx     → "/register"  
app/(app)/chat/index.tsx    → "/chat"  
app/(app)/profile/index.tsx → "/profile"  

Folders in parentheses like (auth) or (app) are **route groups** and do **not** affect the URL.

---

## Layout Strategy

### Root Layout (app/_layout.tsx)

Responsible for:

- Global navigation stack  
- App-level providers  
- Global modal setup  
- Future auth redirect logic  

Example:

import { Stack } from 'expo-router';

export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}

---

### Auth Layout (app/(auth)/_layout.tsx)

Used for:

- Login  
- Register  
- Public access screens  

---

### App Layout (app/(app)/_layout.tsx)

Used for:

- Authenticated screens  
- Chat  
- Profile  
- Dashboard  

---

## Public vs Protected Screens

### Public Screens

Accessible before login:

app/index.tsx  
app/(auth)/login.tsx  
app/(auth)/register.tsx  

---

### Protected Screens

Accessible after login:

app/(app)/chat/index.tsx  
app/(app)/profile/index.tsx  

---

## Components Rules

### Shared UI (shared/ui)

Reusable across the entire app:

- Button  
- Input  
- Modal  
- ScreenLayout  
- Card  

---

### Feature Components (features/*/components)

Used only inside one feature:

features/chat/components/MessageBubble.tsx  
features/chat/components/ChatInput.tsx  

---

### Screen-local Components

Used only within a specific screen:

app/home/components/HomeHeader.tsx  

---

## Business Logic Rules

Screens should remain thin.

A screen should:

- Render UI  
- Call hooks  
- Trigger actions  
- Handle navigation  

Business logic belongs in:

features/  

Reusable infrastructure belongs in:

shared/lib/  

---

## Data Flow

Screen  
  ↓  
Hook  
  ↓  
Feature Store / API / WS  
  ↓  
Shared Lib  

Example:

app/(app)/chat/index.tsx  
  ↓  
useChat()  
  ↓  
features/chat/store.ts  
  ↓  
features/chat/ws.ts  
  ↓  
shared/lib/websocket.ts  

---

## WebSocket Strategy

Do not handle WebSocket directly inside screens.

Use:

shared/lib/websocket.ts      # Base websocket client  
features/chat/ws.ts          # Chat-specific logic  
features/chat/store.ts       # State management  

---

## Recommended Pattern

app/       → routing and layouts  
features/  → domain logic  
shared/    → reusable foundation  

This structure is scalable, maintainable, and production-ready.