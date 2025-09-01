import React, { useState, useEffect } from 'react';

// Operational Journal panel for logs
function Logs({ setError }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const response = await window.electronAPI.getLogs();
        setLogs(response);
      } catch (err) {
        setError('Failed to fetch logs: ' + err.message);
      }
    };
    fetchLogs();
  }, []);

  const handleExport = async (format) => {
    try {
      const response = await window.electronAPI.exportLogs(format);
      setError(`Exported logs as ${format}`);
    } catch (err) {
      setError(`Export failed: ${err.message}`);
    }
  };

  return (
    <section className="panel">
      <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center">
        <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zm-2 4a3 3 0 013-3h10a3 3 0 013 3v2a3 3 0 01-3 3H5a3 3 0 01-3-3v-2z"></path>
        </svg>
        Operational Journal
      </h2>
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => handleExport('JSON')}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors duration-200"
        >
          JSON
        </button>
        <button
          onClick={() => handleExport('CSV')}
          className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors duration-200"
        >
          CSV
        </button>
      </div>
      <p className="text-xs text-blue-400 mb-4">User ID: abc123</p>
      <ul className="text-xs font-mono text-gray-300 bg-gray-800 p-4 rounded-lg h-48 overflow-y-auto">
        {logs.map((log, index) => (
          <li key={index}>
            <span className="text-gray-400">[{log.timestamp}]</span>
            <span className="ml-1">{log.message}:</span>
            <pre className="inline">{JSON.stringify(log.data)}</pre>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Logs;