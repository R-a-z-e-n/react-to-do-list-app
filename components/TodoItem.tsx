
import React from 'react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggleComplete, onDelete }) => {
  return (
    <li className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg transition-all duration-300 hover:shadow-md hover:bg-slate-100 dark:hover:bg-slate-700">
      <div 
        className="flex items-center gap-4 cursor-pointer flex-grow"
        onClick={() => onToggleComplete(todo.id)}
      >
        <div 
          className={`w-6 h-6 rounded-full border-2 ${
            todo.completed 
              ? 'border-green-500 bg-green-500' 
              : 'border-slate-300 dark:border-slate-500'
          } flex items-center justify-center transition-all duration-300`}
        >
          {todo.completed && (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <span 
          className={`flex-grow text-slate-800 dark:text-slate-200 transition-all duration-300 ${
            todo.completed ? 'line-through text-slate-400 dark:text-slate-500' : ''
          }`}
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className="ml-4 flex-shrink-0 p-2 text-slate-400 hover:text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full transition-all duration-200"
        aria-label={`Delete task: ${todo.text}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </li>
  );
};
