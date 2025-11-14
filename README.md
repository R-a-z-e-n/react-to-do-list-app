# React To-Do List App

A dynamic and visually appealing To-Do list application built with React, TypeScript, and Tailwind CSS. Users can add, remove, and mark tasks as complete with a clean and responsive interface.

This project was created to demonstrate a modern, component-based approach to building interactive web applications.

## Features

- **Add Tasks:** Quickly add new tasks through a simple and intuitive input field.
- **Mark as Complete:** Toggle the completion status of tasks with a single click. Completed tasks are visually distinguished.
- **Delete Tasks:** Easily remove tasks that are no longer needed.
- **Persistent Storage:** Your to-do list is automatically saved in your browser's local storage, so your tasks will be waiting for you when you return.
- **Responsive Design:** The application is fully responsive and works beautifully on all devices, from large desktop monitors to small mobile screens.
- **Sleek UI/UX:** A clean, modern design with smooth animations and transitions, built with Tailwind CSS.
- **Empty State:** A helpful message is displayed when there are no tasks, guiding the user to get started.

## Tech Stack

- **React:** A JavaScript library for building user interfaces, used here for its component-based architecture and state management capabilities.
- **TypeScript:** A typed superset of JavaScript that enhances code quality and maintainability.
- **Tailwind CSS:** A utility-first CSS framework that allows for rapid and custom UI development directly within the markup.
- **HTML5 & CSS3:** The foundational web technologies.

## File Structure

```
.
├── index.html          # Main HTML entry point
├── index.tsx           # React application entry point
├── App.tsx             # Main application component, manages state and logic
├── types.ts            # TypeScript type definitions (e.g., the Todo interface)
├── components/
│   ├── TodoInput.tsx   # Component for the task input form
│   └── TodoItem.tsx    # Component for displaying a single to-do item
└── metadata.json       # Project metadata
```

## How It Works

- The main application state (the list of `todos`) is managed in the `App.tsx` component using the `useState` hook.
- The `useEffect` hook is used to synchronize the `todos` state with the browser's `localStorage`, ensuring data persistence.
- User actions like adding, completing, or deleting a task are handled by functions in `App.tsx` which update the state. These functions are passed down as props to the child components.
- `TodoInput.tsx` is a controlled component that captures user input for new tasks.
- `TodoItem.tsx` receives a single `todo` object and functions to handle toggle/delete actions, rendering the task's text and status.
- Styling is applied using Tailwind CSS utility classes, making it easy to create a custom and responsive design without writing separate CSS files.
