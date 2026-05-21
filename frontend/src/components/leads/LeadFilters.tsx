import { Search, Download } from 'lucide-react';
import { useEffect, useState } from 'react';

interface LeadFiltersProps {
  onSearchChange: (val: string) => void;
  onStatusChange: (val: string) => void;
  onSourceChange: (val: string) => void;
  onSortChange: (val: string) => void;
  onExport: () => void;
  status: string;
  source: string;
  sort: string;
}

const LeadFilters = ({
  onSearchChange,
  onStatusChange,
  onSourceChange,
  onSortChange,
  onExport,
  status,
  source,
  sort,
}: LeadFiltersProps) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(searchTerm);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm, onSearchChange]);

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 bg-card p-4 rounded-lg border border-border">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all text-foreground"
        />
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-w-[140px]"
        >
          <option value="">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Lost">Lost</option>
        </select>

        <select
          value={source}
          onChange={(e) => onSourceChange(e.target.value)}
          className="px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-w-[140px]"
        >
          <option value="">All Sources</option>
          <option value="Website">Website</option>
          <option value="Instagram">Instagram</option>
          <option value="Referral">Referral</option>
        </select>

        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="px-4 py-2 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary min-w-[140px]"
        >
          <option value="Latest">Latest First</option>
          <option value="Oldest">Oldest First</option>
        </select>

        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-80 transition-opacity whitespace-nowrap font-medium"
        >
          <Download size={18} />
          Export CSV
        </button>
      </div>
    </div>
  );
};

export default LeadFilters;
