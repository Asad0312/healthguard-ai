import React, { useState } from 'react';
import './UploadDocuments.css';

const UploadDocuments = () => {
  const [files, setFiles] = useState([]);

  const handleFileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setFiles([...files, ...selectedFiles]);
  };

  return (
    <div className="upload-container">
      <h1>Upload Medical Documents</h1>
      
      <div className="upload-area">
        <input
          type="file"
          id="file-upload"
          multiple
          accept=".pdf,.jpg,.png,.jpeg"
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
        <label htmlFor="file-upload" className="upload-box">
          <div className="upload-icon">📁</div>
          <h3>Upload Medical Files</h3>
          <p>Drag & drop or click to browse</p>
          <p className="file-types">Supports: PDF, JPG, PNG, DICOM</p>
        </label>
        
        {files.length > 0 && (
          <div className="files-list">
            <h4>Selected Files ({files.length})</h4>
            <ul>
              {files.map((file, index) => (
                <li key={index}>
                  <span>📄 {file.name}</span>
                  <button onClick={() => setFiles(files.filter((_, i) => i !== index))}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <button className="process-btn">
              Process with AI
            </button>
          </div>
        )}
      </div>
      
      <div className="upload-info">
        <h3>How it works:</h3>
        <ol>
          <li>Upload medical documents (lab reports, prescriptions, doctor's notes)</li>
          <li>AI extracts and organizes health data automatically</li>
          <li>View trends and insights on your dashboard</li>
          <li>Get alerted about potential health risks</li>
        </ol>
      </div>
    </div>
  );
};

export default UploadDocuments;