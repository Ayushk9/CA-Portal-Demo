import { Link } from 'react-router-dom';
import { Users, FileWarning, CheckCircle2, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';

export default function Dashboard() {
  const { clients } = useApp();

  const totalClients = clients.length;
  const pendingCount = clients.filter(c => c.status === 'pending' || c.status === 'overdue').length;
  const clearedCount = clients.filter(c => c.status === 'cleared').length;
  const reminderCount = clients.reduce((sum, c) => sum + c.reminders.length, 0);

  const needsAttention = clients
    .filter(c => c.status === 'overdue' || c.status === 'pending')
    .sort((a, b) => (a.status === 'overdue' ? -1 : 1));

  const recentlyCleared = clients.filter(c => c.status === 'cleared');

  const summaryCards = [
    { label: 'Total Clients', value: totalClients, icon: Users, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Pending Documents', value: pendingCount, icon: FileWarning, color: 'text-warning', bg: 'bg-orange-100' },
    { label: 'Cleared This Month', value: clearedCount, icon: CheckCircle2, color: 'text-success', bg: 'bg-green-100' },
    { label: 'Reminders Sent', value: reminderCount, icon: Bell, color: 'text-accent', bg: 'bg-yellow-100' },
  ];

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map(card => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-card rounded-xl border border-border shadow-sm p-5 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.bg}`}>
                <Icon size={22} className={card.color} />
              </div>
              <div>
                <div className="text-2xl font-bold text-text-main">{card.value}</div>
                <div className="text-xs text-text-muted mt-0.5">{card.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Clients Needing Attention */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold text-text-main text-sm">Clients Needing Attention</h2>
            <span className="text-xs text-text-muted">{needsAttention.length} clients</span>
          </div>
          {needsAttention.length === 0 ? (
            <div className="px-5 py-10 text-center text-text-muted text-sm">
              <CheckCircle2 size={28} className="mx-auto mb-2 text-success" />
              All clients are cleared!
            </div>
          ) : (
            <div className="divide-y divide-border">
              {needsAttention.map(client => (
                <div key={client.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-surface transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-text-main truncate">{client.name}</div>
                    <div className="text-xs text-text-muted mt-0.5">
                      {client.pendingItems.length} item{client.pendingItems.length !== 1 ? 's' : ''} pending
                    </div>
                  </div>
                  <StatusBadge status={client.status} />
                  <Link
                    to={`/clients/${client.id}`}
                    className="text-xs font-semibold text-primary hover:text-accent transition-colors whitespace-nowrap"
                  >
                    View →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recently Cleared */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-border flex items-center justify-between">
            <h2 className="font-semibold text-text-main text-sm">Recently Cleared</h2>
            <span className="text-xs text-text-muted">{recentlyCleared.length} clients</span>
          </div>
          {recentlyCleared.length === 0 ? (
            <div className="px-5 py-10 text-center text-text-muted text-sm">
              No cleared clients yet.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {recentlyCleared.map(client => (
                <div key={client.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-surface transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-text-main truncate">{client.name}</div>
                    <div className="text-xs text-text-muted mt-0.5">{client.service}</div>
                  </div>
                  <StatusBadge status="cleared" />
                  <span className="text-xs text-text-muted whitespace-nowrap">{client.lastActivity}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
