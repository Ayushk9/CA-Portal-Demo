import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Mail, Phone, Building2, User,
  FileText, Bell, StickyNote, CheckCircle2,
  Clock, Plus, Send, X, File
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';

const TABS = ['Documents', 'Reminders', 'Notes'];

export default function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { clients, updateClientStatus, addReminder, addDocumentRequest, updateClientNotes, addToast } = useApp();
  const [activeTab, setActiveTab] = useState('Documents');
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [reminderMsg, setReminderMsg] = useState('');
  const [showDocForm, setShowDocForm] = useState(false);
  const [newDocName, setNewDocName] = useState('');

  const client = clients.find(c => c.id === parseInt(id));
  if (!client) {
    return (
      <div className="text-center py-20">
        <p className="text-text-muted">Client not found.</p>
        <Link to="/clients" className="text-primary text-sm mt-2 inline-block hover:underline">← Back to Clients</Link>
      </div>
    );
  }

  const receivedCount = client.documents.filter(d => d.status === 'received').length;
  const totalDocs = client.documents.length;

  function handleToggleStatus() {
    const newStatus = client.status === 'cleared' ? 'pending' : 'cleared';
    updateClientStatus(client.id, newStatus);
    addToast(`${client.name} marked as ${newStatus}`, 'success');
  }

  function openReminderModal() {
    const pending = client.pendingItems.length > 0
      ? client.pendingItems.join(', ')
      : 'your pending documents';
    setReminderMsg(
      `Dear ${client.name}, this is a reminder that the following documents are still pending: ${pending}. Kindly share them at your earliest convenience.`
    );
    setShowReminderModal(true);
  }

  function handleSendReminder() {
    addReminder(client.id, reminderMsg);
    setShowReminderModal(false);
    addToast('Reminder sent successfully', 'success');
  }

  function handleAddDoc() {
    if (!newDocName.trim()) return;
    addDocumentRequest(client.id, newDocName.trim());
    setNewDocName('');
    setShowDocForm(false);
    addToast('Document request added', 'success');
  }

  return (
    <div className="max-w-4xl space-y-5">
      {/* Back */}
      <button
        onClick={() => navigate('/clients')}
        className="flex items-center gap-1.5 text-sm text-text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Clients
      </button>

      {/* Client header card */}
      <div className="bg-card rounded-xl border border-border shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-2xl font-bold text-text-main">{client.name}</h2>
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                client.type === 'Business' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
              }`}>
                {client.type === 'Business' ? <Building2 size={11} /> : <User size={11} />}
                {client.type}
              </span>
              <StatusBadge status={client.status} />
            </div>
            <div className="mt-3 flex flex-col sm:flex-row gap-x-6 gap-y-1.5 text-sm text-text-muted">
              <span className="font-medium text-text-main">{client.service}</span>
              <a href={`mailto:${client.email}`} className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Mail size={13} /> {client.email}
              </a>
              <a href={`tel:${client.phone}`} className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Phone size={13} /> +91 {client.phone}
              </a>
            </div>
          </div>
          <button
            onClick={handleToggleStatus}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 border ${
              client.status === 'cleared'
                ? 'border-warning text-warning hover:bg-orange-50'
                : 'border-success text-success hover:bg-green-50'
            }`}
          >
            {client.status === 'cleared' ? 'Mark as Pending' : 'Mark as Cleared'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        {/* Tab bar */}
        <div className="border-b border-border flex">
          {TABS.map(tab => {
            const icons = { Documents: FileText, Reminders: Bell, Notes: StickyNote };
            const Icon = icons[tab];
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium border-b-2 transition-all duration-150 -mb-px ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-muted hover:text-text-main hover:border-border'
                }`}
              >
                <Icon size={15} />
                {tab}
                {tab === 'Reminders' && client.reminders.length > 0 && (
                  <span className="text-[10px] bg-text-muted/20 text-text-muted rounded-full px-1.5 py-0.5">
                    {client.reminders.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div className="p-5">
          {/* DOCUMENTS TAB */}
          {activeTab === 'Documents' && (
            <div className="space-y-4">
              {/* Summary */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-text-muted">
                  <span className="font-semibold text-text-main">{receivedCount}</span> of{' '}
                  <span className="font-semibold text-text-main">{totalDocs}</span> documents received
                  <span className={`ml-3 text-xs font-medium ${receivedCount === totalDocs ? 'text-success' : 'text-warning'}`}>
                    {receivedCount === totalDocs ? '✓ All received' : `${totalDocs - receivedCount} pending`}
                  </span>
                </div>
              </div>

              {/* Doc list */}
              <div className="space-y-2">
                {client.documents.map(doc => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-surface/50 hover:bg-surface transition-colors"
                  >
                    <File size={16} className={doc.status === 'received' ? 'text-success' : 'text-text-muted'} />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-text-main truncate">{doc.name}</div>
                      <div className="text-xs text-text-muted mt-0.5">
                        {doc.uploadedOn ? `Uploaded ${doc.uploadedOn}` : 'Not yet received'}
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      doc.status === 'received'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {doc.status === 'received' ? (
                        <span className="flex items-center gap-1"><CheckCircle2 size={11} /> Received</span>
                      ) : (
                        <span className="flex items-center gap-1"><Clock size={11} /> Pending</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* Add doc form */}
              {showDocForm ? (
                <div className="flex gap-2 mt-3">
                  <input
                    type="text"
                    placeholder="Document name (e.g. Form 26AS.pdf)"
                    value={newDocName}
                    onChange={e => setNewDocName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddDoc()}
                    autoFocus
                    className="flex-1 px-3 py-2 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                  <button
                    onClick={handleAddDoc}
                    className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Add
                  </button>
                  <button
                    onClick={() => { setShowDocForm(false); setNewDocName(''); }}
                    className="px-3 py-2 border border-border rounded-xl text-sm text-text-muted hover:bg-surface transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowDocForm(true)}
                  className="flex items-center gap-2 text-sm text-primary font-medium hover:text-accent transition-colors mt-2"
                >
                  <Plus size={16} />
                  Add Document Request
                </button>
              )}
            </div>
          )}

          {/* REMINDERS TAB */}
          {activeTab === 'Reminders' && (
            <div className="space-y-4">
              {client.reminders.length === 0 ? (
                <div className="text-center py-10">
                  <Bell size={28} className="mx-auto mb-2 text-text-muted/40" />
                  <p className="text-text-muted text-sm">No reminders sent yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {client.reminders.map(r => (
                    <div key={r.id} className="px-4 py-3.5 rounded-xl border border-border bg-surface/50">
                      <div className="flex items-center justify-between gap-3 mb-1.5">
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {r.channel}
                        </span>
                        <span className="text-xs text-text-muted">{r.sentOn}</span>
                      </div>
                      <p className="text-sm text-text-main leading-relaxed">{r.message}</p>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={openReminderModal}
                className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                <Send size={15} />
                Send New Reminder
              </button>
            </div>
          )}

          {/* NOTES TAB */}
          {activeTab === 'Notes' && (
            <div>
              <textarea
                className="w-full min-h-[200px] p-4 border border-border rounded-xl text-sm text-text-main resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors placeholder:text-text-muted/60"
                placeholder="Add notes about this client... (auto-saved on blur)"
                defaultValue={client.notes || ''}
                onBlur={e => {
                  updateClientNotes(client.id, e.target.value);
                  addToast('Notes saved', 'success');
                }}
              />
              <p className="text-xs text-text-muted mt-2">Notes are saved automatically when you click away.</p>
            </div>
          )}
        </div>
      </div>

      {/* Reminder Modal */}
      {showReminderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-main">Send Reminder</h3>
              <button
                onClick={() => setShowReminderModal(false)}
                className="text-text-muted hover:text-text-main transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mb-1">
              <label className="text-xs font-medium text-text-muted uppercase tracking-wide">Message</label>
            </div>
            <textarea
              className="w-full min-h-[140px] p-3 border border-border rounded-xl text-sm text-text-main resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary mt-1"
              value={reminderMsg}
              onChange={e => setReminderMsg(e.target.value)}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSendReminder}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                <Send size={15} />
                Send via Email
              </button>
              <button
                onClick={() => setShowReminderModal(false)}
                className="px-5 py-2.5 border border-border rounded-xl text-sm text-text-muted hover:bg-surface transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
