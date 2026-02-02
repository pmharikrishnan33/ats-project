import React, { useState } from 'react';
import './Dashboard.css';
import{ToastContainer,toast} from'react-toastify'
import { analyzeATS } from "../../services/atsApi";


const Dashboard = () => {
  // Renamed state for clarity: 'jobDescription' for text, 'resumes' for files
  const [jobDescription, setJobDescription] = useState('');
  const [resumeFiles, setResumeFiles] = useState([]);
  const [results, setResults] = useState([]);

  const handleResumeChange = (e) => {
    // Converts FileList to an Array
    setResumeFiles([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (!jobDescription || resumeFiles.length === 0) {
      toast.error("Add job description and resumes");
      return;
    }

    try {
      const { data } = await analyzeATS(jobDescription, resumeFiles);
      setResults(data.results);
      toast.success("Analysis completed");
    } catch (err) {
      toast.error("Analysis failed");
    }
  };

  return (
    <div className="hr-dashboard">
      <div className="dashboard-header">
        <h1>SmartHire Talent Radar</h1>
        <p>Bridge the gap between job requirements and top-tier talent with AI precision.</p>
      </div>

      <div className="upload-container">
        {/* Left Side: Job Description Text Input */}
        <div className="upload-section">
          <div className="section-icon">✍️</div>
          <h2>Job Blueprint</h2>
          <p className="subtitle">Paste the full job description or key requirements here.</p>
          
          <textarea 
            className='jd-textarea'
            value={jobDescription}
            placeholder="e.g. We are looking for a React Developer with 3 years experience..."
            onChange={(e) => setJobDescription(e.target.value)}
            required
          ></textarea>
        </div> 

        {/* Right Side: Resumes File Upload */}
        <div className="upload-section">
          <div className="section-icon">📂</div>
          <h2>Applicant Stack</h2>
          <p className="subtitle">Upload the PDF resumes you want to screen and rank.</p>
          
          <div className={`drop-zone ${resumeFiles.length > 0 ? 'highlight' : ''}`}>
            <input 
              type="file" 
              multiple 
              accept=".pdf" 
              onChange={handleResumeChange} 
              id="file-input"
            />
            <label htmlFor="file-input" className="file-label">
              <p>{resumeFiles.length > 0 ? `✅ ${resumeFiles.length} Resumes Ready` : "Drag & Drop Resumes or Click"}</p>
              <span className="file-hint">Standard PDF format only</span>
            </label>
          </div>
        </div>
      </div>

      <div className="action-footer">
        <button className="analyze-btn" onClick={handleSubmit}>Submit</button>
      </div>

      {results.map((item, index) => (
  <div key={index} className="result-card">
    <h4>
      #{index + 1} — {item.originalName}
    </h4>
    <p>Match Score: <b>{item.score}%</b></p>
    {/* <p>Matched Keywords: {item.matchedKeywords.join(", ")}</p> */}
    <button
      className="download-btn"
      onClick={() => {
        // Use backend-saved filename
        window.open(
          `http://localhost:5000/api/ats/download/${encodeURIComponent(item.fileName)}`
        );
      }}
    >
      Download PDF
    </button>
  </div>
))}



    </div>
)}

export default Dashboard;