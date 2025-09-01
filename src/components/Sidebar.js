import React, { useState } from 'react';

// Collapsible sidebar for navigation
function Sidebar({ setActivePanel, activePanel }) {
  const [collapsed, setCollapsed] = useState(false);

  const items = [
    { id: 'file', icon: 'M14 2H6a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2zm-1 2v4l-3-2-3 2V4h6z', label: 'File & Reconcile' },
    { id: 'pattern', icon: 'M5 8h10M5 11h10M5 14h10', stroke: true, label: 'Pattern Matcher' },
    { id: 'dataset', icon: 'M10 2a4 4 0 00-4 4v1H5a1 1 0 00-1 1v7a1 1 0 001 1h10a1 1 0 001-1V8a1 1 0 00-1-1h-1V6a4 4 0 00-4-4zm2 5H8V6a2 2 0 114 0v1z', label: 'Dataset Creator' },
    { id: 'grok', icon: 'M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 1h10v2H5V6zm0 4h10v2H5v-2zm0 4h7v2H5v-2z', label: 'Grok Chat' },
    { id: 'logs', icon: 'M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zm-2 4a3 3 0 013-3h10a3 3 0 013 3v2a3 3 0 01-3 3H5a3 3 0 01-3-3v-2z', label: 'Operational Journal' },
  ];

  return (
    <aside className={`sidebar bg-gray-900 flex flex-col border-r border-gray-800 shadow-xl ${collapsed ? 'collapsed' : ''}`}>
      <div className="flex items-center justify-end p-2 border-b border-gray-800">
        <button
          className="p-2 text-gray-400 hover:bg-gray-800 rounded transition-colors duration-200"
          onClick={() => setCollapsed(!collapsed)}
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 4h14v2H3V4zm0 6h14v2H3v-2zm0 6h14v2H3v-2z"></path>
          </svg>
        </button>
      </div>
      <nav className="flex-1 space-y-2 py-4">
        {items.map(item => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            className={`nav-item w-full p-3 flex items-center text-gray-400 hover:bg-gray-800 rounded-lg mx-2 transition-colors duration-200 ${activePanel === item.id ? 'active bg-gray-700' : ''}`}
            onClick={() => setActivePanel(item.id)}
          >
            <svg className="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" stroke={item.stroke ? 'currentColor' : undefined} strokeWidth={item.stroke ? 2 : undefined}>
              <path d={item.icon}></path>
            </svg>
            <span className={`nav-text ml-3 text-sm font-medium ${collapsed ? 'hidden' : ''}`}>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;