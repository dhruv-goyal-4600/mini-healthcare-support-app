import React, { useMemo } from 'react';
import { analyzeData } from '../utils/aiLogic';

const SummaryPanel = ({ data }) => {
    const analysis = useMemo(() => analyzeData(data), [data]);

    if (!data || data.length === 0) {
        return (
            <div className="glass-panel fade-in" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                <h3>Thinking... 🤖</h3>
                <p className="text-muted">No data available for AI analysis yet. Submit some requests to see the magic!</p>
            </div>
        );
    }

    return (
        <div className="glass-panel fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem' }}>
                <div>
                    <h2 style={{ marginBottom: '0.25rem' }}>🤖 AI Data Summary</h2>
                    <span className="text-muted" style={{ fontSize: '0.9rem' }}>Real-time prioritization analysis</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>{analysis.total}</div>
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>Total Requests</div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {analysis.insights.map((insight, index) => (
                    <div
                        key={index}
                        style={{
                            padding: '1rem',
                            background: 'rgba(255,255,255,0.5)',
                            borderRadius: '0.5rem',
                            borderLeft: index === 0 ? '4px solid var(--primary)' : index === 2 ? '4px solid var(--danger)' : '4px solid var(--secondary)'
                        }}
                    >
                        {/* Render bold text if present in string */}
                        <span dangerouslySetInnerHTML={{
                            __html: insight
                                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                .replace(/⚠️/g, '<span style="font-size:1.2em">⚠️</span>')
                        }} />
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2rem' }}>
                <h4>Recent Submissions</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '200px', overflowY: 'auto' }}>
                    {data.slice().reverse().slice(0, 5).map((req) => (
                        <div key={req.id} style={{ fontSize: '0.9rem', padding: '0.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                            <strong>{req.fullName}</strong> requested <em>{req.type}</em>
                            <br />
                            <span className="text-muted" style={{ fontSize: '0.8rem' }}>{new Date(req.timestamp).toLocaleString()}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SummaryPanel;
