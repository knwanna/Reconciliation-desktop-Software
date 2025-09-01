import React from 'react';

// Dataset Creator panel
function DatasetCreator({ setError }) {
  const handleCreate = async () => {
    try {
      const response = await window.electronAPI.createDataset();
      setError('Dataset created: ' + JSON.stringify(response));
    } catch (err) {
      setError('Dataset creation failed: ' + err.message);
    }
  };

  return (
    <section className="panel">
      <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center">
        <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-1 1v7a1 1 0 001 1h10a1 1 0 001-1V8a1 1 0 00-1-1h-1V6a4 4 0 00-4-4zm2 5H8V6a2 2 0 114 0v1z"></path>
        </svg>
        Dataset Creator
      </h2>
      <button
        onClick={handleCreate}
        className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors duration-200"
      >
        Create Dataset
      </button>
    </section>
  );
}

export default DatasetCreator;