import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const EVENT_BADGES = {
  created: { label: 'Skapad',     bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
  updated: { label: 'Uppdaterad', bg: 'bg-blue-100',  text: 'text-blue-800',  border: 'border-blue-300'  },
  deleted: { label: 'Borttagen',  bg: 'bg-red-100',   text: 'text-red-800',   border: 'border-red-300'   },
};

function formatTimestamp(ts) {
  return new Date(ts).toLocaleString('sv-SE', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  });
}

function TagList({ items, variant }) {
  if (!items || items.length === 0) return null;
  const colors = variant === 'add'
    ? 'bg-green-100 text-green-700'
    : 'bg-red-100 text-red-700';
  const prefix = variant === 'add' ? '+' : '−';
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((name, i) => (
        <span key={i} className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors}`}>
          {prefix} {name}
        </span>
      ))}
    </div>
  );
}

function SnapshotView({ snapshot }) {
  if (!snapshot) return null;

  const sections = [
    { label: 'Deltagare',   items: snapshot.participants },
    { label: 'CL-vinnare',  items: snapshot.clWinReports },
    { label: 'EL-vinnare',  items: snapshot.ulWinReports },
  ];

  return (
    <div className="space-y-3">
      {sections.map(({ label, items }) => (
        <div key={label}>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</p>
          {items && items.length > 0 ? (
            <div className="flex flex-wrap gap-1">
              {items.map((item, i) => (
                <span key={i} className="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-700">
                  {item.playerName}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">Inga</p>
          )}
        </div>
      ))}
    </div>
  );
}

function ChangesView({ changes }) {
  if (!changes) return null;

  const listChanges = [
    { label: 'Deltagare tillagda',    items: changes.participantsAdded,   variant: 'add' },
    { label: 'Deltagare borttagna',   items: changes.participantsRemoved, variant: 'remove' },
    { label: 'CL-vinster tillagda',   items: changes.clWinsAdded,         variant: 'add' },
    { label: 'CL-vinster borttagna',  items: changes.clWinsRemoved,       variant: 'remove' },
    { label: 'EL-vinster tillagda',   items: changes.elWinsAdded,         variant: 'add' },
    { label: 'EL-vinster borttagna',  items: changes.elWinsRemoved,       variant: 'remove' },
  ].filter(s => s.items && s.items.length > 0);

  const metaChanges = [
    changes.nameChanged  && { label: 'Namn',         from: changes.nameChanged.from,  to: changes.nameChanged.to },
    changes.dateChanged  && { label: 'Datum',         from: changes.dateChanged.from,  to: changes.dateChanged.to },
    changes.isVmChanged  && { label: 'VM-occasion',   from: changes.isVmChanged.from  ? 'Ja' : 'Nej', to: changes.isVmChanged.to ? 'Ja' : 'Nej' },
  ].filter(Boolean);

  if (listChanges.length === 0 && metaChanges.length === 0) {
    return <p className="text-sm text-gray-400 italic">Inga ändringar registrerade.</p>;
  }

  return (
    <div className="space-y-2">
      {listChanges.map(({ label, items, variant }, i) => (
        <div key={i}>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</p>
          <TagList items={items} variant={variant} />
        </div>
      ))}
      {metaChanges.map(({ label, from, to }, i) => (
        <p key={i} className="text-sm text-gray-700">
          <span className="font-medium">{label}:</span> <span className="text-red-600">{from}</span> → <span className="text-green-600">{to}</span>
        </p>
      ))}
    </div>
  );
}

export default function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(new Set());

  useEffect(() => {
    axios.get(`${API_BASE}/api/session-logs`)
      .then(res => setLogs(res.data))
      .catch(() => setError('Kunde inte ladda loggar.'))
      .finally(() => setLoading(false));
  }, []);

  const toggle = (id) => {
    setExpanded(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <p className="text-gray-500">Laddar loggar...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <p className="text-red-500">{error}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-4 transition-colors">
          ← Hem
        </Link>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Session-loggar</h1>
          <p className="text-sm text-gray-500 mt-1">
            Alla händelser för sessioner — skapade, uppdaterade och borttagna.
          </p>
        </div>

        {logs.length === 0 ? (
          <p className="text-gray-500 text-center py-12">Inga loggar hittade.</p>
        ) : (
          <div className="space-y-3">
            {logs.map(log => {
              const badge = EVENT_BADGES[log.eventType] || EVENT_BADGES.updated;
              const isOpen = expanded.has(log._id);

              return (
                <div key={log._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <button
                    className="w-full text-left p-4 hover:bg-gray-50 transition-colors"
                    onClick={() => toggle(log._id)}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full border ${badge.bg} ${badge.text} ${badge.border}`}>
                          {badge.label}
                        </span>
                        <span className="font-medium text-gray-900 truncate">{log.sessionName}</span>
                        {log.isVm && (
                          <span className="shrink-0 text-xs font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 border border-amber-300">VM</span>
                        )}
                      </div>
                      <div className="shrink-0 flex items-center gap-2">
                        <span className="text-xs text-gray-400 hidden sm:block">{formatTimestamp(log.createdAt)}</span>
                        <span className="text-gray-400 text-sm">{isOpen ? '▲' : '▼'}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1 sm:hidden">{formatTimestamp(log.createdAt)}</p>
                  </button>

                  {isOpen && (
                    <div className="border-t border-gray-100 px-4 pb-4 pt-3">
                      {log.eventType === 'created' && (
                        <p className="text-sm text-gray-600">
                          Session skapad {new Date(log.sessionDate).toLocaleDateString('sv-SE')}.
                          {log.isVm ? ' Markerad som VM-occasion.' : ''}
                        </p>
                      )}

                      {log.eventType === 'deleted' && (
                        <div>
                          <p className="text-sm font-semibold text-red-600 mb-3">Session raderad — fullständig snapshot:</p>
                          <SnapshotView snapshot={log.snapshot} />
                        </div>
                      )}

                      {log.eventType === 'updated' && (
                        <ChangesView changes={log.changes} />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
