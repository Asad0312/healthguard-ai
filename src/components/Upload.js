// pages/UploadDocuments.js
import React, { useState } from 'react';
import './UploadDocuments.css';

const UploadDocuments = () => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setFiles([...files, ...selectedFiles]);
  };

  const handleUpload = async () => {
    setUploading(true);
    // Simulate API call
    setTimeout(() => {
      setUploading(false);
      alert('Files uploaded successfully! AI processing will begin shortly.');
      setFiles([]);
    }, 2000);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  return (
    <div className="upload-container">
      <h1>Upload Medical Documents</h1>
      
      <div className="upload-box">
        <div className="drop-zone">
          <input
            type="file"
            id="file-input"
            multiple
            accept=".pdf,.jpg,.png,.jpeg"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
          <label htmlFor="file-input" className="upload-label">
            <div className="upload-icon">📄</div>
            <p>Click to select files or drag and drop</p>
            <p className="file-types">Supported: PDF, JPG, PNG</p>
          </label>
        </div>
        
        {files.length > 0 && (
          <div className="files-list">
            <h3>Selected Files ({files.length})</h3>
            <ul>
              {files.map((file, index) => (
                <li key={index}>
                  <span>{file.name}</span>
                  <button onClick={() => removeFile(index)}>×</button>
                </li>
              ))}
            </ul>
            
            <button 
              className="upload-button"
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? 'Processing...' : 'Upload & Process with AI'}
            </button>
          </div>
        )}
      </div>
      
      <div className="upload-info">
        <h3>What happens after upload?</h3>
        <ol>
          <li>AI extracts data from your documents</li>
          <li>Health metrics are identified and categorized</li>
          <li>Trends and alerts are generated on your dashboard</li>
          <li>All data is encrypted and stored securely</li>
        </ol>
      </div>
    </div>
  );
};

export default UploadDocuments;