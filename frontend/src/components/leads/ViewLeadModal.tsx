import type { Lead } from '../../types';
import { X, User, Mail, Globe, Clock, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

interface ViewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
}

const statusColors = {
  New: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  Contacted: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  Qualified: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  Lost: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
};

const ViewLeadModal = ({ isOpen, onClose, lead }: ViewLeadModalProps) => {
  if (!isOpen || !lead) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card w-full max-w-lg rounded-xl shadow-lg border border-border flex flex-col">
        <div className="flex justify-between items-center p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Lead Details</h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:bg-secondary p-2 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User size={24} />
            </div>
            <div>
              <h3 className="text-lg font-medium text-foreground">{lead.name}</h3>
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${statusColors[lead.status]}`}>
                {lead.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <div className="flex items-center text-sm text-muted-foreground mb-1">
                <Mail size={14} className="mr-2" />
                Email Address
              </div>
              <p className="text-foreground font-medium">{lead.email}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center text-sm text-muted-foreground mb-1">
                <Globe size={14} className="mr-2" />
                Source
              </div>
              <p className="text-foreground font-medium">{lead.source}</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center text-sm text-muted-foreground mb-1">
                <Clock size={14} className="mr-2" />
                Created At
              </div>
              <p className="text-foreground font-medium">
                {format(new Date(lead.createdAt), 'PPpp')}
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center text-sm text-muted-foreground mb-1">
                <CheckCircle size={14} className="mr-2" />
                Created By
              </div>
              <p className="text-foreground font-medium">
                {lead.createdBy?.name || 'Unknown'}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border flex justify-end bg-secondary/20">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewLeadModal;
