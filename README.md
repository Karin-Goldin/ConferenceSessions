# Conference Sessions Planner

A Next.js web application for browsing and managing conference sessions. Users can filter sessions, view details, and build their personal agenda with conflict detection.

## Tech Stack

- **Next.js 16.1.3** - React framework with App Router
- **TypeScript** - Type safety
- **styled-components** - CSS-in-JS styling
- **Vitest** - Testing framework
- **React 19** - UI library

## Architecture Decisions

### Data Loading

- **Server Components for Initial Data**: The home page (`app/page.tsx`) is a Server Component that fetches all sessions server-side using `getAllSessions()`. This ensures the initial HTML includes all session data, improving SEO and initial load performance.

- **Client Components for Interactivity**: The filtering and search functionality (`SessionsListClient`) is implemented as a Client Component because it requires user interaction (typing, selecting dropdowns) and maintains local state. The filtered results are computed client-side using React's `useMemo` hook.

### Why Client-Side Filtering?

I chose client-side filtering for the following reasons:

1. **Simplicity**: With a static JSON file containing 15 sessions, client-side filtering is fast and doesn't require API calls or server round-trips.
2. **Instant Feedback**: Users get immediate results as they type or change filters, providing a better UX.
3. **Reduced Server Load**: No need to handle filter queries on the server.

**Trade-off**: If the dataset grows significantly (hundreds or thousands of sessions), server-side filtering with URL query parameters would be more appropriate for performance.

### Agenda State Management

The agenda is managed client-side using a custom React hook (`useAgenda`) that:

- Uses React state for immediate UI updates
- Persists to `localStorage` automatically on every change
- Provides a simple API (`has`, `add`, `remove`, `toggle`)

**Why localStorage?**:

- Simple and sufficient for a client-side assignment
- No backend required
- Data persists across page reloads
- Works offline

**Trade-off**: In a production app, you'd want to sync with a backend API to support multiple devices and user accounts.

### Session Details Page

The session details page (`app/sessions/[id]/page.tsx`) is an async Server Component that:

- Fetches session data server-side
- Uses Next.js 16's async `params` API
- Handles 404 errors with `notFound()`

### Styling

I chose **styled-components** because:

- Component-scoped styles
- TypeScript support
- Easy to maintain and extend
- Familiar API for React developers

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (Server Component)
│   ├── sessions/[id]/     # Dynamic session details page
│   └── agenda/            # My Agenda page
├── components/            # React components
│   ├── SessionCard.tsx
│   ├── SessionsListClient.tsx
│   ├── AgendaButton.tsx
│   └── AgendaLink.tsx
├── lib/                   # Utility functions
│   ├── sessions.ts       # Session data access
│   ├── time.ts           # Time overlap & conflict detection
│   └── agendaStorage.ts   # localStorage persistence
├── hooks/                 # Custom React hooks
│   └── useAgenda.ts      # Agenda state management
├── types/                 # TypeScript types
│   └── session.ts
└── data/                  # Static data
    └── sessions.json     # 15 sessions across 4 tracks
```

## Features

- ✅ Browse all conference sessions
- ✅ Filter by track (Frontend, Backend, DevOps, AI)
- ✅ Filter by time of day (Morning, Afternoon, Evening)
- ✅ Search by title or speaker name
- ✅ View detailed session information
- ✅ Add/remove sessions from personal agenda
- ✅ Visual conflict detection for overlapping sessions
- ✅ Persistent agenda (localStorage)
- ✅ Responsive design

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Testing

The project includes unit tests for time-related utilities:

```bash
npm test
```

Tests cover:

- `sessionsOverlap`: Detecting when two sessions overlap
- `findConflicts`: Finding all conflicting sessions in a list

Located in `src/__tests__/time.test.ts` using Vitest.

## Trade-offs & Shortcuts

Due to time constraints, I made the following trade-offs:

1. **Simple Conflict Detection**: Basic time overlap detection. Doesn't account for travel time between halls or user preferences.
2. **Basic Styling**: Clean and functional UI, but not pixel-perfect or heavily polished.
3. **Limited Tests**: Focused on core business logic (time conflicts). Could add more component tests.

## What I Would Improve With More Time

With additional time, I would focus on the following improvements:

1. **More Comprehensive Testing**  
   Add component tests for user interactions (filtering, agenda actions) using Testing Library.

2. **Improved Accessibility**  
   Enhance keyboard navigation, add ARIA labels, and improve screen reader support.

3. **Better UX Feedback**  
   Add loading states, empty states, and toast notifications for agenda actions.

4. **Performance Optimizations**  
   Implement memoization and virtualized lists for handling larger session datasets.

5. **Design Enhancements**  
   Further polish the UI with animations, transitions, and improved responsive behavior.
