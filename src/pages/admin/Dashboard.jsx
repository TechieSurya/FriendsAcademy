import React from 'react';
import {
    Users,
    BookOpen,
    FileText,
    TrendingUp,
    UserPlus,
    Upload,
    PlusCircle,
    Clock,
    FileCheck,
    FileQuestion
} from 'lucide-react';

const Dashboard = () => {
    // Mock Data for Statistics
    const stats = [
        {
            title: 'Total Users',
            value: '1,234',
            change: '+12% from last month',
            icon: Users,
            color: 'bg-blue-50 text-blue-600',
            trendColor: 'text-green-600'
        },
        {
            title: 'Active Tests',
            value: '25',
            change: '+3 new this week',
            icon: FileQuestion,
            color: 'bg-purple-50 text-purple-600',
            trendColor: 'text-purple-600'
        },
        {
            title: 'Study Materials',
            value: '142',
            change: '15 files added recently',
            icon: BookOpen,
            color: 'bg-amber-50 text-amber-600',
            trendColor: 'text-amber-600'
        },
    ];

    // Mock Data for Recent Activity
    const activities = [
        { id: 1, text: 'New user "Rahul Kumar" registered', time: '2 mins ago', type: 'user' },
        { id: 2, text: 'Test "Botany Basics" was updated', time: '1 hour ago', type: 'test' },
        { id: 3, text: 'New study material uploaded', time: '3 hours ago', type: 'upload' },
        { id: 4, text: 'Solutions added for "Test #4"', time: '5 hours ago', type: 'solution' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Welcome Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Welcome back, Admin! 👋</h1>
                    <p className="text-gray-500 text-sm mt-1">Here's what's happening with your academy today.</p>
                </div>
                <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-500 shadow-sm">
                        Last Login: Today, 9:00 AM
                    </span>
                    <button className="px-4 py-2 bg-[#0b2913] text-white text-sm font-medium rounded-xl hover:bg-[#154d24] transition-colors shadow-lg shadow-[#0b2913]/20">
                        Generate Report
                    </button>
                </div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow duration-300">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                                    <h3 className="text-2xl font-bold text-gray-800 mt-2">{stat.value}</h3>
                                </div>
                                <div className={`p-3 rounded-xl ${stat.color}`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="mt-4 flex items-center text-xs">
                                <span className={`font-medium ${stat.trendColor}`}>{stat.change}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="space-y-8">
                {/* Quick Actions */}
                <div className="space-y-6">
                    <h2 className="text-lg font-bold text-gray-800">Quick Actions</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* 1. Add Student */}
                        <button className="group p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:border-[#0b2913]/30 hover:shadow-md transition-all text-left">
                            <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                <UserPlus className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-800 text-sm">Add Student</h3>
                            <p className="text-xs text-gray-400 mt-1">Register new user</p>
                        </button>

                        {/* 2. Upload Test */}
                        <button className="group p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:border-[#0b2913]/30 hover:shadow-md transition-all text-left">
                            <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                <FileQuestion className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-800 text-sm">Upload Test</h3>
                            <p className="text-xs text-gray-400 mt-1">Add new mock exam</p>
                        </button>

                        {/* 3. Upload Solutions */}
                        <button className="group p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:border-[#0b2913]/30 hover:shadow-md transition-all text-left">
                            <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                <FileCheck className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-800 text-sm">Upload Solutions</h3>
                            <p className="text-xs text-gray-400 mt-1">Add answer keys</p>
                        </button>

                        {/* 4. Upload Material */}
                        <button className="group p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:border-[#0b2913]/30 hover:shadow-md transition-all text-left">
                            <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                <Upload className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-gray-800 text-sm">Upload Material</h3>
                            <p className="text-xs text-gray-400 mt-1">Add PDF / Video</p>
                        </button>
                    </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-gray-800">Recent Activity</h2>
                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">View All</button>
                    </div>
                    <div className="space-y-6">
                        {activities.map((activity) => (
                            <div key={activity.id} className="flex gap-4 relative">
                                {/* Timeline Line */}
                                <div className="absolute left-[19px] top-8 bottom-[-24px] w-px bg-gray-100 last:hidden"></div>

                                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center border-2 border-white shadow-sm z-10 
                                    ${activity.type === 'user' ? 'bg-blue-50 text-blue-500' :
                                        activity.type === 'test' ? 'bg-purple-50 text-purple-500' :
                                            activity.type === 'upload' ? 'bg-amber-50 text-amber-500' :
                                                activity.type === 'solution' ? 'bg-emerald-50 text-emerald-500' : 'bg-gray-50 text-gray-500'
                                    }`}>
                                    {activity.type === 'user' && <UserPlus className="w-4 h-4" />}
                                    {activity.type === 'test' && <FileQuestion className="w-4 h-4" />}
                                    {activity.type === 'upload' && <Upload className="w-4 h-4" />}
                                    {activity.type === 'solution' && <FileCheck className="w-4 h-4" />}
                                </div>
                                <div>
                                    <p className="text-sm text-gray-700 font-medium leading-tight">{activity.text}</p>
                                    <div className="flex items-center text-xs text-gray-400 mt-1">
                                        <Clock className="w-3 h-3 mr-1" />
                                        {activity.time}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
