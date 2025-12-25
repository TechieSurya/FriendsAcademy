import React, { useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, FileText, Image, LogOut } from 'lucide-react';
import logo from '../assets/logo.jpg';

const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (!isAdmin) {
            navigate('/admin/login');
        }
    }, [navigate]);

    // Close sidebar on route change (mobile)
    useEffect(() => {
        setIsSidebarOpen(false);
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/admin/login');
    };

    const navItems = [
        { path: '/admin/dashboard', name: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/user-access', name: 'User Access', icon: Users },
        { path: '/admin/study-material', name: 'Study Material', icon: BookOpen },
        { path: '/admin/tests', name: 'Tests', icon: FileText },
        { path: '/admin/app-banner', name: 'App Banner', icon: Image },
    ];

    return (
        <div className="flex h-screen bg-[#f3f4f6] font-sans overflow-hidden">
            {/* Mobile Hamburger Button */}
            <button
                onClick={() => setIsSidebarOpen(true)}
                className="md:hidden fixed top-4 left-4 z-40 p-2.5 bg-white text-[#0b2913] rounded-xl shadow-lg hover:bg-gray-50 transition-all active:scale-95 border border-gray-100"
                aria-label="Open Sidebar"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>

            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-[#0b2913]/20 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            {/* Sidebar Container */}
            <div className={`
                fixed md:static inset-y-0 left-0 z-50
                flex flex-col
                transform transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)]
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
            `}>
                {/* 
                    Floating Card Logic:
                    - Mobile: Full height, flat edges (standard drawer)
                    - Desktop: Margin-all-around, rounded-3xl, floating effect
                */}
                <div className="h-full md:h-[calc(100vh-2rem)] md:m-4 md:w-72 bg-white text-gray-800 flex flex-col md:rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/50 relative overflow-hidden">

                    {/* Subtle Top Decorative Gradient */}
                    <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#f0fdf4] to-transparent pointer-events-none"></div>

                    {/* Header Section */}
                    <div className="relative z-10 px-6 pt-8 pb-6 flex flex-col items-center">
                        {/* Close Button Mobile */}
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 md:hidden bg-gray-50 rounded-full"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="relative mb-4">
                            <div className="absolute -inset-4 bg-[#d97706]/10 rounded-full blur-xl animate-pulse-slow"></div>
                            <img
                                src={logo}
                                alt="Logo"
                                className="relative h-20 w-20 rounded-2xl shadow-lg object-cover ring-4 ring-white"
                            />
                            <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
                                <div className="w-4 h-4 bg-[#10b981] rounded-full border-2 border-white"></div>
                            </div>
                        </div>

                        <h1 className="font-extrabold text-xl tracking-tight text-[#0b2913] text-center">Friends Academy</h1>
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mt-1">Admin Portal</p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto relative z-10 scrollbar-none">
                        <div className="px-4 mb-4 flex items-center space-x-2">
                            <div className="h-px bg-gray-100 flex-1"></div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Menu</span>
                            <div className="h-px bg-gray-100 flex-1"></div>
                        </div>

                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`relative flex items-center space-x-3 px-5 py-3.5 rounded-2xl transition-all duration-300 group ${isActive
                                            ? 'bg-[#0b2913] text-white shadow-[#0b2913]/30 shadow-lg translate-y-[-1px]'
                                            : 'text-gray-500 hover:bg-gray-50 hover:text-[#0b2913]'
                                        }`}
                                >
                                    <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                    <span className="font-semibold text-sm tracking-wide">{item.name}</span>

                                    {/* Active Indicator Chevron */}
                                    {isActive && (
                                        <div className="absolute right-4 w-1.5 h-1.5 rounded-full bg-[#d97706]"></div>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Bottom Actions - Logout Only */}
                    <div className="p-4 mt-auto">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-3 px-5 py-3.5 rounded-2xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all duration-300 group"
                        >
                            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span className="font-semibold text-sm tracking-wide">Logout</span>
                        </button>
                    </div>

                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-auto bg-[#f3f4f6]">
                <div className="p-4 md:p-8 max-w-7xl mx-auto animate-fade-in pt-20 md:pt-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;
