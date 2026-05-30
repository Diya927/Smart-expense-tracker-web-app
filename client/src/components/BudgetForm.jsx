import React, { useState } from 'react';
import { budgetService } from '../services/api';
import { Sliders, SlidersHorizontal } from 'lucide-react';

const BudgetForm = ({ onBudgetSet }) => {
    const [formData, setFormData] = useState({
        category: 'Food',
        amount: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const budgetCategories = ['Food', 'Rent', 'Travel', 'Shopping', 'Bills', 'Education', 'Other'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await budgetService.set({
                category: formData.category,
                amount: parseFloat(formData.amount),
                period: 'monthly'
            });
            setFormData({ category: 'Food', amount: '' });
            onBudgetSet();
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to save configuration.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                <Sliders size={18} className="text-purple-600" /> Set Category Budget Cap
            </h3>

            {error && (
                <div className="bg-rose-50 text-rose-600 border border-rose-100 text-xs px-3 py-2 rounded-lg mb-4">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Target Category</label>
                    <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 text-slate-800"
                    >
                        {budgetCategories.map((cat) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Maximum Limit Cap</label>
                    <input
                        type="number"
                        required
                        min="1"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 text-slate-800"
                        placeholder="Set threshold e.g. 5000"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-md shadow-purple-500/10 transition-all disabled:opacity-50"
                >
                    {loading ? 'Locking Limit...' : 'Enforce Budget'}
                </button>
            </form>
        </div>
    );
};

export default BudgetForm;