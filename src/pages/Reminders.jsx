import { Phone, Bell, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export default function Reminders() {
  const { clients, addToast } = useApp();

  // Priority: overdue OR 3+ reminders and still not cleared
  const priorityClients = clients.filter(
    c => c.status === 'overdue' || (c.reminders.length >= 3 && c.status !== 'cleared')
  );

  // All reminders across all clients, newest first
  const allReminders = clients
    .flatMap(c =>
      c.reminders.map(r => ({ ...r, clientName: c.name, clientId: c.id }))
    )
    .sort((a, b) => {
      const parseDate = str => new Date(str.replace(
        /(\d+) (\w+) (\d+)/,
        (_, d, m, y) => `${m} ${d}, ${y}`
      ));
      return parseDate(b.sentOn) - parseDate(a.sentOn);
    });

  function handleCallNow() {
    addToast('Calling feature not available in demo', 'info');
  }

  return (
    <div className="max-w-4xl space-y-7">
      {/* Priority Call List */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <h2 className="font-semibold text-text-main">Priority Call List</h2>
          {priorityClients.length > 0 && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-danger px-2.5 py-1 rounded-full">
              <AlertTriangle size={11} />
              Needs Immediate Attention
            </span>
          )}
        </div>

        {priorityClients.length === 0 ? (
          <div className="bg-card rounded-xl border border-border shadow-sm px-6 py-10 text-center">
            <Bell size={28} className="mx-auto mb-2 text-text-muted/40" />
            <p className="text-text-muted text-sm">No priority clients at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {priorityClients.map(client => (
              <div key={client.id} className="bg-card rounded-xl border border-danger/30 shadow-sm p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-text-main">{client.name}</div>
                    <div className="text-sm text-text-muted mt-0.5 flex items-center gap-1.5">
                      <Phone size={12} />
                      +91 {client.phone}
                    </div>
                  </div>
                  <span className="text-xs font-medium bg-red-100 text-red-700 px-2 py-1 rounded-full whitespace-nowrap">
                    {client.reminders.length} reminder{client.reminders.length !== 1 ? 's' : ''} sent
                  </span>
                </div>

                {client.pendingItems.length > 0 && (
                  <div>
                    <div className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-1.5">Pending Documents</div>
                    <ul className="space-y-1">
                      {client.pendingItems.map((item, i) => (
                        <li key={i} className="text-xs text-text-main flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-warning inline-block shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={handleCallNow}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-danger text-white rounded-lg text-xs font-semibold hover:bg-danger/90 transition-colors"
                  >
                    <Phone size={12} />
                    Call Now
                  </button>
                  <Link
                    to={`/clients/${client.id}`}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-xs font-medium text-text-muted hover:text-primary hover:border-primary transition-colors"
                  >
                    View Client
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* All Sent Reminders */}
      <section>
        <h2 className="font-semibold text-text-main mb-4">All Sent Reminders</h2>
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          {allReminders.length === 0 ? (
            <div className="px-6 py-10 text-center">
              <Bell size={28} className="mx-auto mb-2 text-text-muted/40" />
              <p className="text-text-muted text-sm">No reminders sent yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {allReminders.map((r, i) => (
                <div key={`${r.id}-${i}`} className="px-5 py-4 flex gap-4 hover:bg-surface/60 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Bell size={14} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Link
                        to={`/clients/${r.clientId}`}
                        className="text-sm font-semibold text-primary hover:text-accent transition-colors"
                      >
                        {r.clientName}
                      </Link>
                      <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        {r.channel}
                      </span>
                    </div>
                    <p className="text-sm text-text-muted leading-relaxed line-clamp-2">{r.message}</p>
                  </div>
                  <div className="text-xs text-text-muted whitespace-nowrap shrink-0 pt-0.5">{r.sentOn}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
