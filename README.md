# Task Dashboard UI

A lightweight React-based task management dashboard that helps teams track, organize, and prioritize their daily work items.

## Features

- **Task List** – View all tasks with status indicators (To Do, In Progress, Done)
- **Task Card** – Rich task cards showing title, description, assignee, and priority
- **Status Filter** – Filter tasks by their current status with task counts per category
- **Priority Badges** – Visual priority indicators (High, Medium, Low)

## Tech Stack

- React 18 + TypeScript
- CSS Modules for scoped styling
- Jest + React Testing Library for unit tests

## Getting Started

```bash
npm install
npm start
```

## Running Tests

```bash
npm test
```

## Project Structure

```
src/
├── components/
│   ├── TaskCard/          # Individual task card component
│   ├── TaskList/          # List of task cards with filtering
│   └── StatusFilter/      # Status filter toolbar
├── types/
│   └── Task.ts            # TypeScript type definitions
├── App.tsx
└── index.tsx
```

## License

MIT
