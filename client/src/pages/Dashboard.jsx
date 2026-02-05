import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Plus, Trash2, CheckCircle, Circle, Calendar, Edit2, XCircle } from 'lucide-react';
import { cn } from '../utils/cn';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [loading, setLoading] = useState(true);
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState('');

    useEffect(() => {
        fetchTodos();
    }, []);

    const fetchTodos = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/todos');
            setTodos(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const addTodo = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        try {
            const res = await axios.post('http://localhost:5000/api/todos', { title });
            setTodos([res.data, ...todos]);
            setTitle('');
        } catch (err) {
            console.error(err);
        }
    };

    const startEditing = (todo) => {
        setEditingId(todo._id);
        setEditTitle(todo.title);
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditTitle('');
    };

    const updateTodo = async (id) => {
        if (!editTitle.trim()) return;

        try {
            const res = await axios.put(`http://localhost:5000/api/todos/${id}`, {
                title: editTitle
            });
            setTodos(todos.map(todo => todo._id === id ? res.data : todo));
            setEditingId(null);
            setEditTitle('');
        } catch (err) {
            console.error(err);
        }
    };

    const toggleComplete = async (id, currentStatus) => {
        try {
            const res = await axios.put(`http://localhost:5000/api/todos/${id}`, {
                isCompleted: !currentStatus
            });
            setTodos(todos.map(todo => todo._id === id ? res.data : todo));
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTodo = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/todos/${id}`);
            setTodos(todos.filter(todo => todo._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-64">Loading...</div>;
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-200">
                <div className="p-6 sm:p-10">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            Hello, {user?.username}!
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">
                            You have {todos.filter(t => !t.isCompleted).length} pending tasks
                        </p>
                    </div>

                    <form onSubmit={addTodo} className="relative mb-8">
                        <input
                            type="text"
                            className="w-full pl-6 pr-14 py-4 rounded-xl bg-gray-50 dark:bg-gray-700 border-none ring-1 ring-gray-200 dark:ring-gray-600 focus:ring-2 focus:ring-primary text-gray-900 dark:text-white placeholder-gray-400 text-lg transition-all shadow-sm"
                            placeholder="What needs to be done?"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        <button
                            type="submit"
                            className="absolute right-3 top-3 p-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors"
                        >
                            <Plus size={20} />
                        </button>
                    </form>

                    <div className="space-y-4">
                        {todos.length === 0 ? (
                            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
                                <div className="flex justify-center mb-4">
                                    <CheckCircle size={48} className="text-gray-300 dark:text-gray-600" />
                                </div>
                                <p>No tasks yet. Add one above!</p>
                            </div>
                        ) : (
                            todos.map(todo => (
                                <div
                                    key={todo._id}
                                    className="group flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200 animate-in fade-in slide-in-from-bottom-2"
                                >
                                    <div className="flex items-center space-x-4 flex-1">
                                        <button
                                            onClick={() => toggleComplete(todo._id, todo.isCompleted)}
                                            className={cn(
                                                "flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                                todo.isCompleted
                                                    ? "bg-green-500 border-green-500 text-white"
                                                    : "border-gray-300 dark:border-gray-500 text-transparent hover:border-green-500"
                                            )}
                                        >
                                            <CheckCircle size={14} className={cn("transform transition-transform", todo.isCompleted ? "scale-100" : "scale-0")} />
                                        </button>

                                        {editingId === todo._id ? (
                                            <div className="flex-1 flex items-center space-x-2">
                                                <input
                                                    type="text"
                                                    value={editTitle}
                                                    onChange={(e) => setEditTitle(e.target.value)}
                                                    className="flex-1 px-3 py-1 rounded-md bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary"
                                                    autoFocus
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') updateTodo(todo._id);
                                                        if (e.key === 'Escape') cancelEditing();
                                                    }}
                                                />
                                                <button
                                                    onClick={() => updateTodo(todo._id)}
                                                    className="p-1 text-green-600 hover:text-green-700"
                                                >
                                                    <CheckCircle size={18} />
                                                </button>
                                                <button
                                                    onClick={cancelEditing}
                                                    className="p-1 text-red-500 hover:text-red-600"
                                                >
                                                    <XCircle size={18} />
                                                </button>
                                            </div>
                                        ) : (
                                            <span
                                                className={cn(
                                                    "text-lg transition-all duration-200 break-all cursor-pointer",
                                                    todo.isCompleted
                                                        ? "text-gray-400 dark:text-gray-500 line-through decoration-gray-400"
                                                        : "text-gray-700 dark:text-gray-200"
                                                )}
                                                onDoubleClick={() => startEditing(todo)}
                                            >
                                                {todo.title}
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex items-center space-x-2 ml-4">
                                        <span className="text-xs text-gray-400 hidden sm:flex items-center">
                                            <Calendar size={12} className="mr-1" />
                                            {new Date(todo.createdAt).toLocaleDateString()}
                                        </span>

                                        {editingId !== todo._id && (
                                            <>
                                                <button
                                                    onClick={() => startEditing(todo)}
                                                    className="text-gray-400 hover:text-blue-500 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => deleteTodo(todo._id)}
                                                    className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
