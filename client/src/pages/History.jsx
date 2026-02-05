import { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, PlusCircle, Edit2, CheckCircle, Trash2, XCircle, ArrowRight } from 'lucide-react';

const History = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/history', {
                    headers: { 'x-auth-token': localStorage.getItem('token') }
                });
                setHistory(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    const getActionIcon = (action) => {
        switch (action) {
            case 'created': return <PlusCircle className="text-blue-500" size={24} />;
            case 'updated': return <Edit2 className="text-amber-500" size={24} />;
            case 'completed': return <CheckCircle className="text-emerald-500" size={24} />;
            case 'uncompleted': return <XCircle className="text-gray-500" size={24} />;
            case 'deleted': return <Trash2 className="text-rose-500" size={24} />;
            default: return <Clock className="text-gray-500" size={24} />;
        }
    };

    const getActionColor = (action) => {
        switch (action) {
            case 'created': return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
            case 'updated': return 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800';
            case 'completed': return 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800';
            case 'uncompleted': return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
            case 'deleted': return 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800';
            default: return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64">Loading...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto">
            <div className="mb-8 flex items-center">
                <Clock className="w-8 h-8 text-primary mr-3" />
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Activity History
                </h1>
            </div>

            {history.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
                    <Clock size={48} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400 text-lg">No history yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {history.map((item) => (
                        <div
                            key={item._id}
                            className={`p-6 rounded-xl border-l-4 shadow-sm hover:shadow-md transition-all duration-200 bg-white dark:bg-gray-800 ${getActionColor(item.action).split(' ')[2] === 'border-l-4' ? '' : getActionColor(item.action).replace('bg', 'border-l') + ' border-l-gray-200 dark:border-l-gray-700'}`}
                            style={{ borderLeftColor: item.action === 'created' ? '#3b82f6' : item.action === 'completed' ? '#10b981' : item.action === 'deleted' ? '#f43f5e' : item.action === 'updated' ? '#f59e0b' : '#6b7280' }}
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700">
                                    {getActionIcon(item.action)}
                                </div>
                                <span className="text-xs text-gray-400 font-medium">
                                    {new Date(item.timestamp).toLocaleDateString()}
                                </span>
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 capitalize">
                                {item.action} Task
                            </h3>

                            <div className="text-gray-600 dark:text-gray-300 mb-4 h-20 overflow-hidden relative">
                                {item.action === 'updated' ? (
                                    <div className="flex flex-col space-y-1">
                                        <span className="line-through text-gray-400 text-sm">{item.previousTitle}</span>
                                        <div className="flex items-center text-primary">
                                            <ArrowRight size={14} className="mr-1" />
                                            <span>{item.newTitle}</span>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="line-clamp-3">
                                        "{item.newTitle || item.previousTitle}"
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700 mt-auto">
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default History;
