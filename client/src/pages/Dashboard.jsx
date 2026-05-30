import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardService, transactionService, authService } from '../services/api';
import { LogOut, DollarSign, TrendingUp, TrendingDown, Wallet, AlertTriangle, RefreshCw, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Import our newly created functional form components
import TransactionForm from '../components/TransactionForm';
import BudgetForm from '../components/BudgetForm';

const Dashboard = () => {
    const navigate = useNavigate();
    const currentUser = authService.getCurrentUser();
    
    const [summary, setSummary] = useState({ totalIncome: 0, totalExpenses: 0, netBalance: 0 });
    const [categoryData, setCategoryData] = useState([]);
    const [alerts, setAlerts] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#64748b'];

    const fetchDashboardData = async () => {
        try {
            const summaryRes = await dashboardService.getSummary();
            const txRes = await transactionService.getAll();
            
            setSummary(summaryRes.summary);
            setCategoryData(summaryRes.categorySplits);
            setAlerts(summaryRes.budgetAlerts);
            setTransactions(txRes); // Fetch all transactions for a complete scrollable stream
        } catch (err) {
            console.error('Error fetching dashboard metrics:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteTransaction = async (id) => {
        if (window.confirm('Are you sure you want to delete this transaction record?')) {
            try {
                await transactionService.delete(id);
                fetchDashboardData(); // Instantly refresh charts and calculations
            } catch (err) {
                console.error('Error deleting transaction:', err);
            }
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="flex flex-col items-center gap-3">
                    <RefreshCw className="animate-spin text-blue-600" size={32} />
                    <p className="text-slate-500 font-medium text-sm">Aggregating Financial Metrics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800">
            {/* Navigation Header */}
            <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-blue-600 rounded-xl text-white">
                        <Wallet size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">SmartExpense</h1>
                        <p className="text-xs text-slate-500">Welcome back, {currentUser?.name}</p>
                    </div>
                </div>
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl transition-all text-sm font-medium"
                >
                    <LogOut size={16} /> Sign Out
                </button>
            </nav>

            <main className="max-w-7xl mx-auto p-6 space-y-6">
                {/* Real-time Budget Limit Violation Warning Banner */}
                {alerts.filter(a => a.isOverBudget).length > 0 && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2 animate-pulse">
                        <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                            <AlertTriangle size={18} className="text-amber-600" /> Spending Threshold Warnings Triggered
                        </div>
                        <ul className="text-xs text-amber-700 list-disc list-inside space-y-1">
                            {alerts.filter(a => a.isOverBudget).map((alert, idx) => (
                                <li key={idx}>
                                    Your spending in <strong>{alert.category}</strong> has reached {alert.actualSpent} {currentUser?.currency}, exceeding your limit cap of {alert.budgetLimit} {currentUser?.currency}! ({alert.percentageUsed}% utilized)
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* KPI Financial Metric Summary Widgets */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Inflow Earnings</p>
                            <h3 className="text-2xl font-bold mt-1 text-emerald-600">+{summary.totalIncome} {currentUser?.currency}</h3>
                        </div>
                        <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><TrendingUp size={24} /></div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Outflow Costs</p>
                            <h3 className="text-2xl font-bold mt-1 text-rose-600">-{summary.totalExpenses} {currentUser?.currency}</h3>
                        </div>
                        <div className="p-3 bg-rose-50 rounded-xl text-rose-600"><TrendingDown size={24} /></div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Net Wallet Balance</p>
                            <h3 className={`text-2xl font-bold mt-1 ${summary.netBalance >= 0 ? 'text-blue-600' : 'text-rose-700'}`}>
                                {summary.netBalance} {currentUser?.currency}
                            </h3>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><DollarSign size={24} /></div>
                    </div>
                </div>

                {/* TWO-COLUMN LAYOUT: Interactive Forms on Left, Analytics Charts on Right */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column: Data Capture Forms */}
                    <div className="lg:col-span-1 space-y-6">
                        <TransactionForm onTransactionAdded={fetchDashboardData} />
                        <BudgetForm onBudgetSet={fetchDashboardData} />
                    </div>

                    {/* Right Column: Visual Aggregations & Charts */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Pie Chart Component Card */}
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Category Spending Outflows</h4>
                                <div className="h-56 flex items-center justify-center relative">
                                    {categoryData.length === 0 ? (
                                        <p className="text-xs text-slate-400">No transaction records logged</p>
                                    ) : (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={4} dataKey="amount" nameKey="category">
                                                    {categoryData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    )}
                                </div>
                            </div>

                            {/* Bar Chart Component Card */}
                            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">Actual Cost vs Target Limit Targets</h4>
                                <div className="h-56">
                                    {alerts.length === 0 ? (
                                        <div className="h-full flex items-center justify-center">
                                            <p className="text-xs text-slate-400">No category limits set</p>
                                        </div>
                                    ) : (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={alerts}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                                <XAxis dataKey="category" tick={{ fontSize: 9 }} />
                                                <YAxis tick={{ fontSize: 9 }} />
                                                <Tooltip />
                                                <Legend wrapperStyle={{ fontSize: '10px' }} />
                                                <Bar dataKey="budgetLimit" fill="#e2e8f0" name="Limit Target" radius={[4, 4, 0, 0]} />
                                                <Bar dataKey="actualSpent" fill="#3b82f6" name="Actual Spent" radius={[4, 4, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Interactive Transaction Ledger Sheet */}
                        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h4 className="text-sm font-bold text-slate-700">Account Transaction Ledger History</h4>
                                <button 
                                    onClick={fetchDashboardData} 
                                    className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
                                >
                                    <RefreshCw size={14} />
                                </button>
                            </div>
                            {transactions.length === 0 ? (
                                <p className="text-xs text-slate-400 text-center py-8">Your financial ledger is completely empty. Use the input forms on the left to start tracking metrics.</p>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                                <th className="py-3 px-2">Description</th>
                                                <th className="py-3 px-2">Category</th>
                                                <th className="py-3 px-2">Date Logged</th>
                                                <th className="py-3 px-2 text-right">Amount</th>
                                                <th className="py-3 px-2 text-center">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50 text-sm">
                                            {transactions.map((tx) => (
                                                <tr key={tx._id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="py-3 px-2 font-medium text-slate-800">{tx.description}</td>
                                                    <td className="py-3 px-2">
                                                        <span className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-600">
                                                            {tx.category}
                                                        </span>
                                                    </td>
                                                    <td className="py-3 px-2 text-xs text-slate-400">{new Date(tx.date).toLocaleDateString()}</td>
                                                    <td className={`py-3 px-2 text-right font-bold ${tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                        {tx.type === 'income' ? '+' : '-'}{tx.amount} {tx.currency}
                                                    </td>
                                                    <td className="py-3 px-2 text-center">
                                                        <button 
                                                            onClick={() => handleDeleteTransaction(tx._id)}
                                                            className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-all"
                                                            title="Delete Record"
                                                        >
                                                            <Trash2 size={15} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;