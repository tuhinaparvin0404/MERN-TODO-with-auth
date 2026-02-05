import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { User, Camera, Upload, Check } from 'lucide-react';

const Profile = () => {
    const { user, uploadAvatar } = useContext(AuthContext);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [uploading, setUploading] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);

        if (selectedFile) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(selectedFile);
        } else {
            setPreview(null);
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setError('');
        setMessage('');

        try {
            await uploadAvatar(file);
            setMessage('Profile updated successfully!');
            setFile(null);
        } catch (err) {
            setError('Failed to upload image');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-colors duration-200">
                <div className="bg-indigo-600 h-32 w-full"></div>
                <div className="px-8 pb-8">
                    <div className="relative -mt-16 mb-6 flex justify-center">
                        <div className="relative">
                            <div className="h-32 w-32 rounded-full border-4 border-white dark:border-gray-800 overflow-hidden bg-gray-200 dark:bg-gray-700">
                                {preview ? (
                                    <img src={preview} alt="Profile Preview" className="h-full w-full object-cover" />
                                ) : user?.profileImage ? (
                                    <img src={`http://localhost:5000${user.profileImage}`} alt="Profile" className="h-full w-full object-cover" />
                                ) : (
                                    <div className="h-full w-full flex items-center justify-center text-gray-400">
                                        <User size={48} />
                                    </div>
                                )}
                            </div>
                            <label htmlFor="file-upload" className="absolute bottom-0 right-0 bg-primary hover:bg-primary-dark text-white p-2 rounded-full cursor-pointer shadow-md transition-colors">
                                <Camera size={18} />
                            </label>
                            <input id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{user?.username}</h2>
                        <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
                    </div>

                    {file && (
                        <div className="mb-6 flex flex-col items-center animate-in fade-in slide-in-from-top-2">
                            <div className="text-sm text-gray-500 mb-2">Selected: {file.name}</div>
                            <button
                                onClick={handleUpload}
                                disabled={uploading}
                                className="flex items-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
                            >
                                {uploading ? 'Uploading...' : (
                                    <>
                                        <Upload size={16} className="mr-2" />
                                        Save New Photo
                                    </>
                                )}
                            </button>
                        </div>
                    )}

                    {message && (
                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 text-center">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 text-center">
                            {error}
                        </div>
                    )}

                    <div className="border-t border-gray-100 dark:border-gray-700 pt-6">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Account Stats</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
                                <span className="block text-2xl font-bold text-primary">Active</span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
                                <span className="block text-2xl font-bold text-primary">{new Date(user?.createdAt).toLocaleDateString()}</span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Joined</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
