import React from 'react';
import { Button } from '../../common';
import { FileQuestion } from 'lucide-react';

export const NotFoundView: React.FC<{ onNavigateHome: () => void }> = ({ onNavigateHome }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
      <div className="p-4 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 rounded-full mb-4">
        <FileQuestion className="w-12 h-12" />
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">404 - Page Not Found</h1>
      <p className="text-sm text-slate-500 max-w-md mb-6">
        The requested CRM route could not be located.
      </p>
      <Button variant="primary" onClick={onNavigateHome}>
        Back to Dashboard
      </Button>
    </div>
  );
};
