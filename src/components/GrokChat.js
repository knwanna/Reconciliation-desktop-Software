import React, { useState } from 'react';

// Grok Chat panel for AI queries
function GrokChat({ setError }) {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');

  const handleSend = async () => {
    if (!query.trim()) {
      setError('Query cannot be empty');
      return;
    }
    try {
      const res = await window.electronAPI.queryGrok(query);
      setResponse(res.response);
    } catch (err) {
      setError('Grok query failed: ' + err.message);
    }
  };

  return (
    <section className="panel">
      <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center">
        <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h10v2H5V6zm0 4h10v2H5v-2zm0 4h7v2H5v-2z"></path>
        </svg>
        Grok Chat
      </h2>
      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 font-mono focus:outline-none focus:ring-1 focus:ring-blue-500"
        rows="2"
        placeholder="Enter query (e.g., Summarize dataset)"
      />
      <button
        onClick={handleSend}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!query.trim()}
      >
        Send
      </button>
      <pre className="text-xs font-mono text-gray-300 bg-gray-800 p-4 rounded-lg h-48 overflow-y-auto mt-4">
        {response || 'No response available'}
      </pre>
    </section>
  );
}

export default GrokChat;