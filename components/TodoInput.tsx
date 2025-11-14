
import React, { useState } from 'react';

interface TodoInputProps {
  onAddTask: (text: string) => void;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAddTask }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAddTask(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a new task..."
        className="flex-grow w-full px-4 py-3 text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 border-2 border-transparent focus:border-blue-500 dark:focus:border-blue-500 rounded-lg outline-none transition-colors duration-200"
      />
      <button
        type="submit"
        className="flex-shrink-0 px-5 py-3 font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!text.trim()}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        <span className="sr-only">Add Task</span>
      </button>
    </form>
  );
};
