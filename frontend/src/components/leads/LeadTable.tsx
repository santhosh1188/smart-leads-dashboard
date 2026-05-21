import type { Lead } from '../../types';
import { Edit2, Trash2, Eye } from 'lucide-react';
import { format } from 'date-fns';

interface LeadTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onView: (lead: Lead) => void;
  onDelete: (id: string) => void;
  userRole?: string;
  loading: boolean;
}

const statusColors = {
  New: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  Contacted: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  Qualified: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  Lost: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

const LeadTable = ({ leads, onEdit, onView, onDelete, userRole, loading }: LeadTableProps) => {
  if (loading) {
    return (
      <div className="animate-pulse flex flex-col space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-muted rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No leads found.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-secondary/50 text-foreground text-sm border-b border-border">
            <th className="p-4 font-semibold">Name</th>
            <th className="p-4 font-semibold">Email</th>
            <th className="p-4 font-semibold">Status</th>
            <th className="p-4 font-semibold">Source</th>
            <th className="p-4 font-semibold">Created</th>
            <th className="p-4 font-semibold text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr
              key={lead._id}
              className="border-b border-border last:border-0 hover:bg-secondary/20 transition-colors"
            >
              <td className="p-4 font-medium text-foreground">{lead.name}</td>
              <td className="p-4 text-muted-foreground">{lead.email}</td>
              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[lead.status]}`}
                >
                  {lead.status}
                </span>
              </td>
              <td className="p-4 text-muted-foreground">{lead.source}</td>
              <td className="p-4 text-sm text-muted-foreground">
                {format(new Date(lead.createdAt), 'MMM d, yyyy')}
              </td>
              <td className="p-4 flex justify-end space-x-2">
                <button
                  onClick={() => onView(lead)}
                  className="p-2 text-muted-foreground hover:text-primary hover:bg-secondary rounded transition-colors"
                  title="View Lead"
                >
                  <Eye size={16} />
                </button>
                <button
                  onClick={() => onEdit(lead)}
                  className="p-2 text-muted-foreground hover:text-primary hover:bg-secondary rounded transition-colors"
                  title="Edit Lead"
                >
                  <Edit2 size={16} />
                </button>
                {userRole === 'Admin' && (
                  <button
                    onClick={() => onDelete(lead._id)}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-secondary rounded transition-colors"
                    title="Delete Lead"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;
