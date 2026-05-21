import { useState, useEffect, useCallback } from 'react';
import Navbar from '../../components/layout/Navbar';
import LeadFilters from '../../components/leads/LeadFilters';
import LeadTable from '../../components/leads/LeadTable';
import LeadForm from '../../components/leads/LeadForm';
import ViewLeadModal from '../../components/leads/ViewLeadModal';
import api from '../../utils/axios';
import type { Lead, Pagination } from '../../types';
import { useAuthStore } from '../../store/authStore';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuthStore();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ total: 0, page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);

  // Filters state
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [sort, setSort] = useState('Latest');
  const [page, setPage] = useState(1);

  // Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [viewingLead, setViewingLead] = useState<Lead | null>(null);

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/leads', {
        params: { search, status, source, sort, page, limit: 10 },
      });
      setLeads(data.leads);
      setPagination(data.pagination);
    } catch (error) {
      toast.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [search, status, source, sort, page]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await api.delete(`/leads/${id}`);
        toast.success('Lead deleted successfully');
        fetchLeads();
      } catch (error: any) {
        toast.error(error.response?.data?.message || 'Failed to delete lead');
      }
    }
  };

  const handleExport = async () => {
    try {
      const response = await api.get('/leads/export/csv', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'leads.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast.error('Failed to export leads');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Leads Dashboard</h1>
          <button
            onClick={() => {
              setEditingLead(null);
              setIsFormOpen(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 font-medium shadow-sm transition-opacity"
          >
            <Plus size={18} />
            Add Lead
          </button>
        </div>

        <LeadFilters
          status={status}
          source={source}
          sort={sort}
          onSearchChange={(val) => { setSearch(val); setPage(1); }}
          onStatusChange={(val) => { setStatus(val); setPage(1); }}
          onSourceChange={(val) => { setSource(val); setPage(1); }}
          onSortChange={(val) => { setSort(val); setPage(1); }}
          onExport={handleExport}
        />

        <div className="bg-card shadow-sm rounded-xl overflow-hidden border border-border">
          <LeadTable
            leads={leads}
            loading={loading}
            userRole={user?.role}
            onView={(lead) => {
              setViewingLead(lead);
              setIsViewOpen(true);
            }}
            onEdit={(lead) => {
              setEditingLead(lead);
              setIsFormOpen(true);
            }}
            onDelete={handleDelete}
          />
          
          {/* Pagination */}
          {!loading && pagination.pages > 1 && (
            <div className="p-4 border-t border-border flex justify-between items-center bg-secondary/20">
              <span className="text-sm text-muted-foreground">
                Showing page {pagination.page} of {pagination.pages}
              </span>
              <div className="flex space-x-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded bg-card border border-border text-foreground hover:bg-secondary disabled:opacity-50 transition-colors"
                >
                  Previous
                </button>
                <button
                  disabled={page === pagination.pages}
                  onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
                  className="px-3 py-1 rounded bg-card border border-border text-foreground hover:bg-secondary disabled:opacity-50 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <LeadForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        lead={editingLead}
        onSuccess={fetchLeads}
      />

      <ViewLeadModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        lead={viewingLead}
      />
    </div>
  );
};

export default Dashboard;
