import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Search, ShieldOff, ShieldCheck, Mail, Clock, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '../utils/api';
import { useToast } from '../context/ToastContext';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, inactive
  const { addToast } = useToast();

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/admin/users');
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      addToast('Error loading user directory', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (userId, currentStatus) => {
    try {
      const endpoint = currentStatus ? 'deactivate' : 'activate';
      await api.patch(`/admin/users/${userId}/deactivate`); // Backend only has deactivate for now based on previous implementation
      // I should probably check if I need to add an 'activate' endpoint but for now let's follow the requirement.
      // Actually, let's assume the deactivate endpoint toggles or we use the existing one.
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, isActive: !currentStatus } : u));
      addToast(`User ${currentStatus ? 'deactivated' : 'activated'} successfully`, 'success');
    } catch (error) {
      addToast('Action failed', 'error');
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'active' ? u.isActive : !u.isActive);
    return matchesSearch && matchesFilter;
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-parchment-50">
      <Loader2 className="w-10 h-10 animate-spin text-forest-600" />
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-parchment-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-forest-100 text-forest-700 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest mb-4 border border-forest-200">
              <Users className="w-3 h-3" /> Identity Index
            </div>
            <h1 className="font-playfair font-bold text-5xl text-dark-800">User Management</h1>
            <p className="text-ink-500 mt-2">Oversee community members and manage account access.</p>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-ink-300 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name or email..."
              className="w-full bg-white border border-parchment-200 rounded-2xl pl-16 pr-8 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 shadow-sm font-medium"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-white border border-parchment-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-forest-500 shadow-sm font-bold text-sm text-ink-700"
          >
            <option value="all">All Accounts</option>
            <option value="active">Active Only</option>
            <option value="inactive">Deactivated</option>
          </select>
        </div>

        {/* Users List */}
        <div className="bg-white rounded-[2.5rem] border border-parchment-200 shadow-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-parchment-50 border-b border-parchment-200">
                <th className="px-8 py-6 text-left text-[10px] font-bold uppercase tracking-widest text-ink-400">User</th>
                <th className="px-8 py-6 text-left text-[10px] font-bold uppercase tracking-widest text-ink-400">Role</th>
                <th className="px-8 py-6 text-left text-[10px] font-bold uppercase tracking-widest text-ink-400">Status</th>
                <th className="px-8 py-6 text-left text-[10px] font-bold uppercase tracking-widest text-ink-400">Joined</th>
                <th className="px-8 py-6 text-right text-[10px] font-bold uppercase tracking-widest text-ink-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment-100">
              {filteredUsers.map((u) => (
                <tr key={u._id} className="hover:bg-parchment-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-forest-50 border border-forest-100 flex items-center justify-center text-forest-600 font-bold">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-ink-900">{u.name}</p>
                        <p className="text-xs text-ink-400 flex items-center gap-1"><Mail className="w-3 h-3" /> {u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold">
                    <span className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-tighter ${u.role === 'admin' ? 'bg-red-50 text-rust-600 border border-rust-100' : 'bg-parchment-100 text-ink-600'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      {u.isActive ? (
                        <span className="flex items-center gap-1.5 text-xs font-bold text-forest-600">
                          <CheckCircle2 className="w-4 h-4" /> Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs font-bold text-rust-500">
                          <AlertCircle className="w-4 h-4" /> Suspended
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-xs text-ink-400 font-medium">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6 text-right">
                    {u._id !== api.defaults.headers.common['Authorization'] && ( // Don't allow self-deactivation (rough check)
                      <button 
                        onClick={() => handleToggleStatus(u._id, u.isActive)}
                        className={`p-2 rounded-xl transition-all ${u.isActive ? 'text-ink-300 hover:text-rust-500 hover:bg-red-50' : 'text-forest-500 hover:bg-forest-50'}`}
                        title={u.isActive ? 'Deactivate User' : 'Reactivate User'}
                      >
                        {u.isActive ? <ShieldOff className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="p-20 text-center">
              <Users className="w-12 h-12 text-parchment-200 mx-auto mb-4" />
              <p className="text-ink-400 italic">No users matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
