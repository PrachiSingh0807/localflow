# LocalFlow

A local-first productivity workspace inspired by clean Notion/Linear workflows, built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Task manager: add, complete, and delete tasks
- Habit tracker with daily completion and streak logic
- Pomodoro timer with start, pause, reset, and session tracking
- Notes workspace with persistent entries
- Weekly analytics dashboard powered by Recharts
- Full localStorage persistence (no backend)
- Light and dark themes with persistent toggle
- Responsive layout and feature-driven component architecture

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Recharts
- Lucide React

## Project Structure

- src/components/layout: navigation shell and mode toggle
- src/components/ui: reusable UI building blocks
- src/features/tasks: task state and UI
- src/features/habits: habit state, streak handling, and UI
- src/features/pomodoro: timer state and controls
- src/features/notes: note state and editor/list UI
- src/features/analytics: weekly chart and insight panel
- src/hooks: theme and localStorage hooks
- src/utils: date and className helpers
- src/types: shared models

## Setup

1. Install dependencies:
   npm install
2. Start development:
   npm run dev
3. Build production bundle:
   npm run build
4. Preview production output:
   npm run preview

## Notes

- All data is stored in browser localStorage.
- Analytics are computed from task completion dates, habit completions, and pomodoro session history.
