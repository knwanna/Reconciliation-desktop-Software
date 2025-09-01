import React, { useState } from 'react';

// Pattern Matcher panel for regex matching
function PatternMatcher({ setError }) {
  const [pattern, setPattern] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [results, setResults] = useState(null);

  const handleMatch = async () => {
    try {
      new RegExp(pattern);
      const response = await window.electronAPI.matchPattern(pattern);
      setResults(response);
    } catch (err) {
      setError('Invalid regex pattern or API error: ' + err.message);
    }
  };

  return (
    <section className="panel">
      <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center">
        <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M5 8h10M5 11h10M5 14h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
        </svg>
        Pattern Matcher
      </h2>
      <div className="space-y-4">
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="Enter regex pattern"
          className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          onClick={handleMatch}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!pattern.trim()}
        >
          Match
        </button>
        <div className="flex justify-center">
          <button
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            {showAdvanced ? 'Hide' : 'Show'} Advanced Options
          </button>
        </div>
        {showAdvanced && (
          <div className="space-y-2">
            <div className="flex items-center">
              <input type="checkbox" className="mr-1" />
              <label className="text-xs text-gray-400">Chunking</label>
              <input
                type="number"
                defaultValue="1000"
                className="ml-2 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-xs text-gray-300 w-16"
              />
            </div>
          </div>
        )}
        <pre className="text-xs font-mono text-gray-300 bg-gray-800 p-4 rounded-lg h-48 overflow-y-auto">
          {results ? JSON.stringify(results, null, 2) : 'No matches available'}
        </pre>
      </div>
    </section>
  );
}

export default PatternMatcher;