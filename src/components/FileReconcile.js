import React, { useState } from 'react';

// File & Reconcile panel with file upload and accordion outputs
function FileReconcile({ setError }) {
  const [file, setFile] = useState(null);
  const [fileType, setFileType] = useState('Any');
  const [activeAccordion, setActiveAccordion] = useState('preview');
  const [preview, setPreview] = useState('');
  const [results, setResults] = useState(null);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      try {
        const text = await selectedFile.text();
        setPreview(text.slice(0, 500));
        await window.electronAPI.uploadFile(selectedFile.path);
      } catch (err) {
        setError('Failed to read file: ' + err.message);
      }
    } else {
      setError('No file selected');
    }
  };

  const handleReconcile = async () => {
    if (!file) {
      setError('No file selected');
      return;
    }
    try {
      const response = await window.electronAPI.reconcile(file.path, fileType);
      setResults(response);
    } catch (err) {
      setError('Reconciliation failed: ' + err.message);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPreview('');
    setResults(null);
  };

  return (
    <section className="panel active">
      <h2 className="text-xl font-semibold mb-4 text-gray-100 flex items-center">
        <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M14 2H6a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2zm-1 2v4l-3-2-3 2V4h6z"></path>
        </svg>
        File & Reconcile
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="col-span-2">
          <label htmlFor="file-upload" className="sr-only">Upload File</label>
          <input
            id="file-upload"
            type="file"
            onChange={handleFileChange}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300"
          />
        </div>
        <div>
          <label htmlFor="file-type" className="sr-only">File Type</label>
          <select
            id="file-type"
            value={fileType}
            onChange={(e) => setFileType(e.target.value)}
            className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option>Any</option>
            <option>JSON</option>
            <option>CSV</option>
          </select>
        </div>
      </div>
      <p className="text-xs text-gray-400 mb-4">{file ? `Selected: ${file.name} (${(file.size / 1024).toFixed(2)} KB)` : 'No file selected'}</p>
      <div className="flex gap-4">
        <button
          onClick={handleReconcile}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!file}
        >
          Reconcile
        </button>
        <button
          onClick={handleClear}
          className="flex-1 px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 font-medium transition-colors duration-200"
        >
          Clear
        </button>
      </div>
      <div className="mt-6 space-y-2">
        <div className="accordion-item">
          <button
            className={`w-full p-3 text-left font-medium text-sm text-gray-300 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200 accordion-btn ${activeAccordion === 'preview' ? 'active' : ''}`}
            onClick={() => setActiveAccordion(activeAccordion === 'preview' ? '' : 'preview')}
          >
            <span className="flex items-center justify-between">
              Preview
              <svg className={`w-4 h-4 transition-transform duration-200 transform ${activeAccordion === 'preview' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </span>
          </button>
          <div className={`accordion-content mt-2 ${activeAccordion === 'preview' ? 'active' : ''}`}>
            <pre className="text-xs font-mono text-gray-300 bg-gray-800 p-4 rounded-lg h-36 overflow-y-auto">
              {preview || 'No preview available'}
            </pre>
          </div>
        </div>
        <div className="accordion-item">
          <button
            className={`w-full p-3 text-left font-medium text-sm text-gray-300 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200 accordion-btn ${activeAccordion === 'results' ? 'active' : ''}`}
            onClick={() => setActiveAccordion(activeAccordion === 'results' ? '' : 'results')}
          >
            <span className="flex items-center justify-between">
              Results
              <svg className={`w-4 h-4 transition-transform duration-200 transform ${activeAccordion === 'results' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </span>
          </button>
          <div className={`accordion-content mt-2 ${activeAccordion === 'results' ? 'active' : ''}`}>
            <pre className="text-xs font-mono text-gray-300 bg-gray-800 p-4 rounded-lg h-36 overflow-y-auto">
              {results ? JSON.stringify(results, null, 2) : 'No results available'}
            </pre>
            <div className="flex gap-4 mt-4">
              <button className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors duration-200">Copy</button>
              <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition-colors duration-200">Export</button>
            </div>
          </div>
        </div>
        <div className="accordion-item">
          <button
            className={`w-full p-3 text-left font-medium text-sm text-gray-300 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200 accordion-btn ${activeAccordion === 'graph' ? 'active' : ''}`}
            onClick={() => setActiveAccordion(activeAccordion === 'graph' ? '' : 'graph')}
          >
            <span className="flex items-center justify-between">
              Graph
              <svg className={`w-4 h-4 transition-transform duration-200 transform ${activeAccordion === 'graph' ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
              </svg>
            </span>
          </button>
          <div className={`accordion-content mt-2 ${activeAccordion === 'graph' ? 'active' : ''}`}>
            <div className="h-36 bg-gray-800 rounded-lg flex items-center justify-center">
              <p className="text-sm text-gray-400">Knowledge Graph Visualization</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FileReconcile;