import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, Check, X, Shield, BookOpen, FileText, User, Mail, Phone, Lock, Library, UserPlus } from 'lucide-react';

const UserAccess = () => {
    // Mock Data
    const [users, setUsers] = useState([
        { id: 1, name: 'Rahul Kumar', email: 'rahul.k@example.com', phone: '+91 98765 43210', access: { tests: true, materials: true }, status: 'active' },
        { id: 2, name: 'Priya Sharma', email: 'priya.s@example.com', phone: '+91 87654 32109', access: { tests: true, materials: false }, status: 'active' },
        { id: 3, name: 'Amit Patel', email: 'amit.p@example.com', phone: '+91 76543 21098', access: { tests: false, materials: true }, status: 'inactive' },
        { id: 4, name: 'Sneha Gupta', email: 'sneha.g@example.com', phone: '+91 65432 10987', access: { tests: false, materials: false }, status: 'active' },
        { id: 5, name: 'Vikram Singh', email: 'vikram.s@example.com', phone: '+91 54321 09876', access: { tests: true, materials: true }, status: 'active' },
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        access: { tests: true, materials: true }
    });

    // Close modal on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') setIsAddUserModalOpen(false);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    const togglePermission = (userId, type) => {
        setUsers(users.map(user => {
            if (user.id === userId) {
                return {
                    ...user,
                    access: {
                        ...user.access,
                        [type]: !user.access[type]
                    }
                };
            }
            return user;
        }));
    };

    const handleAddUser = (e) => {
        e.preventDefault();
        const id = users.length + 1;
        setUsers([...users, { ...newUser, id, status: 'active' }]);
        setIsAddUserModalOpen(false);
        setNewUser({ name: '', email: '', phone: '', password: '', access: { tests: true, materials: true } });
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.includes(searchTerm)
    );

    return (
        <div className="space-y-6 animate-fade-in relative z-0">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">User Access Control</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage permissions for tests and study materials.</p>
                </div>
                <div className="flex items-center space-x-3">
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors flex items-center shadow-sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                    </button>
                    <button
                        onClick={() => setIsAddUserModalOpen(true)}
                        className="px-4 py-2 bg-[#0b2913] text-white rounded-xl hover:bg-[#154d24] transition-colors shadow-lg shadow-[#0b2913]/20 flex items-center"
                    >
                        <Shield className="w-4 h-4 mr-2" />
                        Add New User
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search by name, email or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b2913]/20 focus:border-[#0b2913] transition-all shadow-sm"
                />
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-20 md:mb-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Contact</th>
                                <th className="p-4 text-xs font-semibold text-center text-gray-500 uppercase tracking-wider">Test Access</th>
                                <th className="p-4 text-xs font-semibold text-center text-gray-500 uppercase tracking-wider">Material Access</th>
                                <th className="p-4 text-xs font-semibold text-right text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0b2913] to-[#1e4d2b] flex items-center justify-center text-white font-bold text-sm">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
                                                <div className="flex items-center mt-0.5">
                                                    <span className={`w-1.5 h-1.5 rounded-full mr-2 ${user.status === 'active' ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                                                    <p className="text-xs text-gray-400 capitalize">{user.status}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm text-gray-600">{user.email}</span>
                                            <span className="text-xs text-gray-400 mt-0.5">{user.phone}</span>
                                        </div>
                                    </td>

                                    {/* Test Access Toggle */}
                                    <td className="p-4 text-center">
                                        <button
                                            onClick={() => togglePermission(user.id, 'tests')}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${user.access.tests ? 'bg-[#0b2913]' : 'bg-gray-200'}`}
                                        >
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${user.access.tests ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                        <div className="mt-1 text-[10px] font-medium text-gray-400 flex items-center justify-center">
                                            <FileText className="w-3 h-3 mr-1" />
                                            {user.access.tests ? 'Granted' : 'Revoked'}
                                        </div>
                                    </td>

                                    {/* Material Access Toggle */}
                                    <td className="p-4 text-center">
                                        <button
                                            onClick={() => togglePermission(user.id, 'materials')}
                                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${user.access.materials ? 'bg-[#d97706]' : 'bg-gray-200'}`}
                                        >
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${user.access.materials ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </button>
                                        <div className="mt-1 text-[10px] font-medium text-gray-400 flex items-center justify-center">
                                            <BookOpen className="w-3 h-3 mr-1" />
                                            {user.access.materials ? 'Granted' : 'Revoked'}
                                        </div>
                                    </td>

                                    <td className="p-4 text-right">
                                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredUsers.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            <p>No users found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Add User Modal */}
            {isAddUserModalOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4"
                    role="dialog"
                    aria-modal="true"
                >
                    {/* Enhanced Backdrop */}
                    <div
                        className="fixed inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 backdrop-blur-md transition-all duration-300"
                        onClick={() => setIsAddUserModalOpen(false)}
                    ></div>

                    {/* Modal Content */}
                    <div className="bg-white rounded-t-[2.5rem] sm:rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.3)] w-full max-w-lg overflow-hidden transform transition-all animate-slide-up sm:animate-scale-in relative z-10 max-h-[92vh] flex flex-col border-t-4 sm:border-t-0 border-[#0b2913]">
                        {/* Premium Header with Gradient */}
                        <div className="relative p-6 sm:p-7 border-b border-gray-100 bg-gradient-to-r from-gray-50 via-white to-gray-50 flex-shrink-0">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0b2913] to-[#1e4d2b] flex items-center justify-center shadow-lg">
                                        <Shield className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Add New User</h2>
                                        <p className="text-xs text-gray-400 font-medium mt-0.5">Create new student account</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsAddUserModalOpen(false)}
                                    className="p-2.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all focus:outline-none group"
                                >
                                    <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                                </button>
                            </div>
                        </div>

                        <div className="overflow-y-auto p-6 md:p-8">
                            <form onSubmit={handleAddUser} className="space-y-5">
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#0b2913] transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                autoFocus
                                                value={newUser.name}
                                                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0b2913]/20 focus:border-[#0b2913] outline-none transition-all placeholder:text-gray-300 font-medium"
                                                placeholder="Full Name"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Email Address</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#0b2913] transition-colors" />
                                            <input
                                                type="email"
                                                required
                                                value={newUser.email}
                                                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0b2913]/20 focus:border-[#0b2913] outline-none transition-all placeholder:text-gray-300 font-medium"
                                                placeholder="Email Id"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Phone Number</label>
                                        <div className="relative group">
                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#0b2913] transition-colors" />
                                            <input
                                                type="tel"
                                                required
                                                value={newUser.phone}
                                                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0b2913]/20 focus:border-[#0b2913] outline-none transition-all placeholder:text-gray-300 font-medium"
                                                placeholder="+91 98765 43210"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">Password</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#0b2913] transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                value={newUser.password}
                                                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#0b2913]/20 focus:border-[#0b2913] outline-none transition-all placeholder:text-gray-300 font-medium"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 rounded-2xl p-4 space-y-3 border border-gray-100">
                                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Initial Access Permissions</h3>

                                    <label className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200 cursor-pointer hover:border-[#0b2913] transition-colors group">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-green-50 text-green-600 rounded-lg group-hover:bg-green-100 transition-colors">
                                                <FileText className="w-5 h-5" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-gray-800">Test Access</span>
                                                <span className="text-[10px] text-gray-400 font-medium">Allow user to take tests</span>
                                            </div>
                                        </div>
                                        <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${newUser.access.tests ? 'bg-[#0b2913]' : 'bg-gray-200'}`}>
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${newUser.access.tests ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </div>
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            checked={newUser.access.tests}
                                            onChange={() => setNewUser({ ...newUser, access: { ...newUser.access, tests: !newUser.access.tests } })}
                                        />
                                    </label>

                                    <label className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200 cursor-pointer hover:border-[#d97706] transition-colors group">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-100 transition-colors">
                                                <BookOpen className="w-5 h-5" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-gray-800">Study Materials</span>
                                                <span className="text-[10px] text-gray-400 font-medium">Access to PDF resources</span>
                                            </div>
                                        </div>
                                        <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${newUser.access.materials ? 'bg-[#d97706]' : 'bg-gray-200'}`}>
                                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${newUser.access.materials ? 'translate-x-6' : 'translate-x-1'}`} />
                                        </div>
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            checked={newUser.access.materials}
                                            onChange={() => setNewUser({ ...newUser, access: { ...newUser.access, materials: !newUser.access.materials } })}
                                        />
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3.5 bg-[#0b2913] text-white font-bold text-lg rounded-xl hover:bg-[#154d24] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#0b2913]/20 flex items-center justify-center space-x-2"
                                >
                                    <span>Create User Account</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserAccess;
