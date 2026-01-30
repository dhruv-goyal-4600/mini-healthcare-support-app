import React, { useState, useEffect } from 'react';
import SupportForm from './components/SupportForm';
import SummaryPanel from './components/SummaryPanel';

function App() {
  const [activeTab, setActiveTab] = useState('form');
  const [requests, setRequests] = useState([]);

  // Load from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('healthcareRequests');
    if (saved) {
      try {
        setRequests(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load requests", e);
      }
    }
  }, []);

  // Save to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('healthcareRequests', JSON.stringify(requests));
  }, [requests]);

  const handleNewRequest = (request) => {
    setRequests([...requests, request]);
    // Optionally auto-switch to summary to show the "live update" effect
    // setActiveTab('summary'); 
  };

  const handleClearData = () => {
    if (confirm("Are you sure you want to clear all data?")) {
      setRequests([]);
      localStorage.removeItem('healthcareRequests');
    }
  };

  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>NGO Connect</h1>
        <p className="text-muted">AI-Powered Rapid Response System</p>
      </header>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <button
          onClick={() => setActiveTab('form')}
          className={activeTab === 'form' ? 'btn-primary' : ''}
          style={{
            background: activeTab === 'form' ? undefined : 'white',
            color: activeTab === 'form' ? undefined : 'var(--text-main)',
            border: activeTab === 'form' ? undefined : '1px solid #ddd'
          }}
        >
          📝 New Request
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={activeTab === 'summary' ? 'btn-primary' : ''}
          style={{
            background: activeTab === 'summary' ? undefined : 'white',
            color: activeTab === 'summary' ? undefined : 'var(--text-main)',
            border: activeTab === 'summary' ? undefined : '1px solid #ddd'
          }}
        >
          📊 AI Insights ({requests.length})
        </button>
      </div>

      {activeTab === 'form' ? (
        <SupportForm onSubmit={handleNewRequest} />
      ) : (
        <>
          <SummaryPanel data={requests} />
          {requests.length > 0 && (
            <button
              onClick={handleClearData}
              style={{
                margin: '1rem auto',
                background: 'transparent',
                border: 'none',
                color: 'var(--text-muted)',
                textDecoration: 'underline',
                fontSize: '0.9rem'
              }}
            >
              Reset All Data
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default App;
