import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FileReconcile from './components/FileReconcile';
import PatternMatcher from './components/PatternMatcher';
import DatasetCreator from './components/DatasetCreator';
import GrokChat from './components/GrokChat';
import Logs from './components/Logs';
import './index.css';

// Main component for app layout and panel management
function App() {
  const [activePanel, setActivePanel] = useState('file');
  const [error, setError] = useState(null);

  const panels = {
    file: <FileReconcile setError={setError} />,
    pattern: <PatternMatcher setError={setError} />,
    dataset: <DatasetCreator setError={setError} />,
    grok: <GrokChat setError={setError} />,
    logs: <Logs setError={setError} />,
  };

  return (
    <div className="flex flex-col h-screen bg-gray-950 text-gray-200 font-inter">
      <Header />
      <div className="flex flex-1">
        <Sidebar setActivePanel={setActivePanel} activePanel={activePanel} />
        <main className="main-content flex-1 bg-gray-950 p-4 overflow-y-auto">
          {error && (
            <div className="mb-4 p-3 bg-red-800 text-red-200 rounded-lg flex items-center justify-between shadow-md">
              <span className="text-sm font-medium">{error}</span>
              <button
                className="ml-2 px-2 py-1 bg-red-700 text-white rounded hover:bg-red-600 text-xs"
                onClick={() => setError(null)}
              >
                Dismiss
              </button>
            </div>
          )}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-4 h-full shadow-lg">
            {panels[activePanel]}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;