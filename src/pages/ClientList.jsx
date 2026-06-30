import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Building2, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatusBadge from '../components/StatusBadge';

const filters = ['All', 'Pending', 'Cleared', 'Overdue'];

export default function ClientList() {
  const { clients } = useApp();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = clients.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.service.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === 'All' || c.status.toLowerCase() === activeFilter.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-6xl space-y-5">
      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search clients by name, service, or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white transition-colors"
          />
        </div>
        <div className="flex gap-1 bg-white border border-border rounded-xl p-1">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                activeFilter === f
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-text-muted hover:text-text-main hover:bg-surface'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface border-b border-border">
                <th className="text-left px-5 py-3 font-semibold text-text-muted text-xs uppercase tracking-wide">Client</th>
                <th className="text-left px-4 py-3 font-semibold text-text-muted text-xs uppercase tracking-wide">Type</th>
                <th className="text-left px-4 py-3 font-semibold text-text-muted text-xs uppercase tracking-wide hidden md:table-cell">Service</th>
                <th className="text-left px-4 py-3 font-semibold text-text-muted text-xs uppercase tracking-wide">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-text-muted text-xs uppercase tracking-wide hidden lg:table-cell">Pending Items</th>
                <th className="text-left px-4 py-3 font-semibold text-text-muted text-xs uppercase tracking-wide hidden lg:table-cell">Last Activity</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-text-muted">
                    No clients found matching your search.
                  </td>
                </tr>
              ) : (
                filtered.map(client => (
                  <tr key={client.id} className="hover:bg-surface/60 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-text-main">{client.name}</div>
                      <div className="text-xs text-text-muted mt-0.5">{client.email}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                        client.type === 'Business'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-purple-100 text-purple-700'
                      }`}>
                        {client.type === 'Business' ? <Building2 size={10} /> : <User size={10} />}
                        {client.type}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-text-muted hidden md:table-cell">{client.service}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={client.status} />
                    </td>
                    <td className="px-4 py-3.5 hidden lg:table-cell">
                      {client.pendingItems.length === 0 ? (
                        <span className="text-text-muted text-xs">—</span>
                      ) : (
                        <span className="text-xs text-warning font-medium">
                          {client.pendingItems.length} item{client.pendingItems.length !== 1 ? 's' : ''}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-text-muted hidden lg:table-cell">{client.lastActivity}</td>
                    <td className="px-4 py-3.5">
                      <Link
                        to={`/clients/${client.id}`}
                        className="inline-flex items-center px-3 py-1.5 rounded-lg bg-primary/5 hover:bg-primary/10 text-primary text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-border bg-surface/50">
            <span className="text-xs text-text-muted">
              Showing {filtered.length} of {clients.length} clients
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
