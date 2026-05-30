import React, { useState } from 'react';
import { transactionService } from '../services/api';
import { PlusCircle, DollarSign, FileText, Tag } from 'lucide-react';

const TransactionForm = ({ onTransactionAdded }) => {
    const [formData, setFormData] = useState({
        amount: '',
        description: '',
        category: 'Food',
        type: 'expense'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const categories = ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Salary', 'Freelance', 'Investments', 'Other'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await transactionService.create({
                ...formData,
                amount: parseFloat(formData.amount)
            });
            // Reset input values on success
            setFormData({ amount: '', description: '', category: 'Food', type: 'expense' });
            // Refresh parent state metric updates instantly
            onTransactionAdded();
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to record entry.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                <PlusCircle size={18} className="text-blue-600" /> Log Transaction Entry
            </h3>

            {error && (
                <div className="bg-rose-50 text-rose-600 border border-rose-100 text-xs px-3 py-2 rounded-lg mb-4">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'expense' })}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${formData.type === 'expense' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                        Expense
                    </button>
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'income' })}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${formData.type === 'income' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                        Income
                    </button>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Amount</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <DollarSign size={14} />
                        </div>
                        <input
                            type="number"
                            required
                            min="0.01"
                            step="any"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800"
                            placeholder="0.00"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <FileText size={14} />
                        </div>
                        <input
                            type="text"
                            required
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800"
                            placeholder="Groceries, Rent payment, etc."
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Category Group</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                            <Tag size={14} />
                        </div>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full pl-8 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 appearance-none"
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/10 transition-all disabled:opacity-50"
                >
                    {loading ? 'Recording Entry...' : 'Add Transaction'}
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;