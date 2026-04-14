'use client';

import { useEffect, useState } from 'react';

export default function AdminPage() {
  const [leads, setLeads] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
        const res = await fetch(`${baseUrl}/leads`);
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        setLeads(data);
      } catch (e) {
        setError('Could not load leads.');
      }
    };
    load();
  }, []);

  return (
    <main style={{ minHeight: '100vh', background: '#020617', color: '#fff', padding: 32 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ fontSize: 40, marginBottom: 8 }}>Lead Dashboard</h1>
        <p style={{ color: '#cbd5e1', marginBottom: 24 }}>Recent submissions from the DBI assessment funnel.</p>

        {error ? <div style={{ color: '#fda4af', marginBottom: 16 }}>{error}</div> : null}

        <div style={{ display: 'grid', gap: 14 }}>
          {leads.map((lead) => (
            <div key={lead.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: 18 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
                <div><strong>Name</strong><div style={{ color: '#cbd5e1', marginTop: 6 }}>{lead.name}</div></div>
                <div><strong>Email</strong><div style={{ color: '#cbd5e1', marginTop: 6 }}>{lead.email}</div></div>
                <div><strong>Phone</strong><div style={{ color: '#cbd5e1', marginTop: 6 }}>{lead.phone}</div></div>
                <div><strong>Recommendation</strong><div style={{ color: '#cbd5e1', marginTop: 6 }}>{lead.recommendation || '-'}</div></div>
                <div><strong>Created</strong><div style={{ color: '#cbd5e1', marginTop: 6 }}>{new Date(lead.createdAt).toLocaleString()}</div></div>
              </div>
            </div>
          ))}

          {!error && leads.length === 0 ? (
            <div style={{ color: '#94a3b8' }}>No leads yet.</div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
