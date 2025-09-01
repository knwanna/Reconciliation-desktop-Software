import React, { useState } from 'react';

// Header with logo and API URL input
function Header() {
  const [apiUrl, setApiUrl] = useState('http://localhost:8888');

  const handleApiUrlChange = async (e) => {
    const newUrl = e.target.value;
    setApiUrl(newUrl);
    try {
      await window.electronAPI.setApiUrl(newUrl);
    } catch (err) {
      console.error('Failed to set API URL:', err);
    }
  };

  return (
    <header className="bg-gray-900 text-gray-200 py-3 px-4 flex items-center justify-between border-b border-gray-800 shadow-md z-10">
      <div className="flex items-center">
        <img src={process.env.NODE_ENV === 'production' && !require('./../public/app-logo.png') ? '/default-logo.png' : 'app-logo.png'} alt="Logo" className="w-6 h-6 mr-2" />
        <h1 className="text-base font-semibold text-gray-100">Reconciliation Service</h1>
      </div>
      <div className="flex items-center space-x-2">
        <label htmlFor="api-url" className="sr-only">API URL</label>
        <input
          id="api-url"
          type="text"
          value={apiUrl}
          onChange={handleApiChange}
          className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-xs text-gray-400 w-40 font-mono focus:outline-none"
        />
        <button className="px-2 py-1 bg-gray-800 text-gray-400 rounded hover:text-gray-200 text-xs">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M15.312 2.872a.75.75 0 00-.594 0l-5.625 2.5a.75.75 0 00-.594 1.356l2.99 1.329-1.928 2.378a3.75 3.75 0 00-.796 3.109L8.7 18.25a.75.75 0 001.35-1.116l-1.99-2.457a2.25 2.25 0 01.488-1.892l2.454-3.033a.75.75 0 00-.488-1.218L4.688 6.5a.75.75 0 00-.594-.648L3 5.5a.75.75 0 00-.594.648L2 6.5l-.094.137a.75.75 0 00-.094.526V18.5A1.5 1.5 0 003 20h14a1.5 1.5 0 001.5-1.5V6.75a.75.75 0 00-1.5 0v11.75a.75.75 0 01-.75.75h-13a.75.75 0 01-.75-.75v-12.5a.75.75 0 01.75-.75h14.5a.75.75 0 00.594-.648L19 3.5l.094-.137a.75.75 0 00.094-.526V1.5A1.5 1.5 0 0018 0H5A1.5 1.5 0 003.5 1.5v12.5a.75.75 0 001.5 0v-11.5c0-.414-.336-.75-.75-.75H3a.75.75 0 00-.75.75v12.5a.75.75 0 00.75.75h14a.75.75 0 00.75-.75v-11.5a.75.75 0 00-.75-.75H4.688A.75.75 0 004.1 2.872zM12 11a1 1 0 100 2 1 1 0 000-2zM10.5 15a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;