import React, { useState, useEffect } from 'react';
import {
    Search,
    Filter,
    Plus,
    FileText,
    Youtube,
    MoreVertical,
    X,
    Upload,
    Link as LinkIcon,
    Trash2,
    Eye,
    BookOpen,
    Clock,
    Check
} from 'lucide-react';

const StudyMaterial = () => {
    // Mock Data
    const [materials, setMaterials] = useState([
        {
            id: 1,
            title: 'Plant Anatomy & Physiology - Part 1',
            type: 'pdf',
            category: 'Botany',
            addedDate: '2023-10-15',
            fileUrl: '#',
            description: 'Comprehensive guide covering cell structure and plant tissues.'
        },
        {
            id: 2,
            title: 'Genetics and Plant Breeding Lecture',
            type: 'video',
            category: 'Genetics',
            addedDate: '2023-10-18',
            videoUrl: 'https://youtube.com/watch?v=mock',
            description: 'Detailed video explanation of Mendelian genetics in plants.'
        },
        {
            id: 3,
            title: 'Environmental Biology PDF',
            type: 'pdf',
            category: 'Ecology',
            addedDate: '2023-10-20',
            fileUrl: '#',
            description: 'Notes on ecosystem dynamics and conservation strategies.'
        }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newMaterial, setNewMaterial] = useState({
        title: '',
        description: '',
        type: 'pdf', // 'pdf' or 'video'
        category: 'General',
        pdfFile: null,
        youtubeLink: ''
    });

    // Close modal on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') setIsModalOpen(false);
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, []);

    const filteredMaterials = materials.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddMaterial = (e) => {
        e.preventDefault();
        const materialToAdd = {
            id: materials.length + 1,
            title: newMaterial.title,
            description: newMaterial.description,
            type: newMaterial.type,
            category: newMaterial.category,
            addedDate: new Date().toISOString().split('T')[0],
            fileUrl: newMaterial.type === 'pdf' ? '#' : null,
            videoUrl: newMaterial.type === 'video' ? newMaterial.youtubeLink : null
        };
        setMaterials([materialToAdd, ...materials]);
        setIsModalOpen(false);
        setNewMaterial({
            title: '',
            description: '',
            type: 'pdf',
            category: 'General',
            pdfFile: null,
            youtubeLink: ''
        });
    };

    return (
        <div className="space-y-6 animate-fade-in relative z-0">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Study Material</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage PDFs and YouTube videos for students.</p>
                </div>
                <div className="flex items-center space-x-3">
                    <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors flex items-center shadow-sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-4 py-2 bg-[#0b2913] text-white rounded-xl hover:bg-[#154d24] transition-colors shadow-lg shadow-[#0b2913]/20 flex items-center"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Material
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search by title or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0b2913]/20 focus:border-[#0b2913] transition-all shadow-sm"
                />
            </div>

            {/* Material Grid/Table Container */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100">
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Material Name</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                                <th className="p-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Added On</th>
                                <th className="p-4 text-xs font-semibold text-right text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredMaterials.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="p-4">
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.type === 'pdf' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                                                {item.type === 'pdf' ? <FileText className="w-5 h-5" /> : <Youtube className="w-5 h-5" />}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800 text-sm leading-tight">{item.title}</p>
                                                <p className="text-xs text-gray-400 mt-1 line-clamp-1">{item.description}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.type === 'pdf' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-600">
                                        {item.category}
                                    </td>
                                    <td className="p-4 text-sm text-gray-400">
                                        <div className="flex items-center">
                                            <Clock className="w-3.5 h-3.5 mr-1.5" />
                                            {item.addedDate}
                                        </div>
                                    </td>
                                    <td className="p-4 text-right space-x-1">
                                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredMaterials.length === 0 && (
                        <div className="p-12 text-center text-gray-500">
                            <BookOpen className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                            <p className="font-medium">No study materials found.</p>
                            <p className="text-sm">Try adjusting your search or add a new material.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Add Material Modal */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4"
                    role="dialog"
                    aria-modal="true"
                >
                    {/* Enhanced Backdrop */}
                    <div
                        className="fixed inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 backdrop-blur-md transition-all duration-300"
                        onClick={() => setIsModalOpen(false)}
                    ></div>

                    {/* Modal Content */}
                    <div className="bg-white rounded-t-[2.5rem] sm:rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.3)] w-full max-w-lg overflow-hidden transform transition-all animate-slide-up sm:animate-scale-in relative z-10 max-h-[92vh] h-full sm:h-auto flex flex-col border-t-4 sm:border-t-0 border-[#0b2913]">
                        {/* Premium Header with Gradient */}
                        <div className="relative p-6 sm:p-7 border-b border-gray-100 bg-gradient-to-r from-gray-50 via-white to-gray-50 flex-shrink-0 z-20">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0b2913] to-[#1e4d2b] flex items-center justify-center shadow-lg">
                                        <Plus className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">Add Study Material</h2>
                                        <p className="text-xs text-gray-400 font-medium mt-0.5">Enrich your digital library</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all focus:outline-none group"
                                >
                                    <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                                </button>
                            </div>
                        </div>

                        <form onSubmit={handleAddMaterial} className="flex flex-col flex-1 overflow-hidden">
                            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 scrollbar-hide">
                                {/* Basic Information Section */}
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-2 mb-4">
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Basic Information</span>
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-600 ml-1 flex items-center">
                                            <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                                            Material Title
                                        </label>
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                required
                                                autoFocus
                                                value={newMaterial.title}
                                                onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
                                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#0b2913]/10 focus:border-[#0b2913] outline-none transition-all placeholder:text-gray-300 font-semibold text-gray-800 hover:border-gray-300 shadow-sm"
                                                placeholder="e.g. Plant Genetics - Mendel's Laws"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-gray-600 ml-1 flex items-center">
                                            <Filter className="w-3.5 h-3.5 mr-1.5" />
                                            Category / Subject
                                        </label>
                                        <div className="relative group">
                                            <input
                                                type="text"
                                                required
                                                value={newMaterial.category}
                                                onChange={(e) => setNewMaterial({ ...newMaterial, category: e.target.value })}
                                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#0b2913]/10 focus:border-[#0b2913] outline-none transition-all placeholder:text-gray-300 font-semibold text-gray-800 hover:border-gray-300 shadow-sm"
                                                placeholder="e.g. Botany, Ecology, Genetics"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Material Type Section */}
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2 mb-3">
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Content Type</span>
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setNewMaterial({ ...newMaterial, type: 'pdf' })}
                                            className={`relative p-4 rounded-2xl border-2 transition-all group ${newMaterial.type === 'pdf' ? 'border-[#0b2913] bg-gradient-to-br from-[#0b2913]/5 to-green-50 shadow-lg shadow-[#0b2913]/10' : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50'}`}
                                        >
                                            <div className="flex flex-col items-center space-y-2">
                                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${newMaterial.type === 'pdf' ? 'bg-[#0b2913] text-white scale-110' : 'bg-red-50 text-red-500 group-hover:scale-105'}`}>
                                                    <FileText className="w-6 h-6" />
                                                </div>
                                                <div className="text-center">
                                                    <p className={`text-sm font-bold ${newMaterial.type === 'pdf' ? 'text-[#0b2913]' : 'text-gray-700'}`}>PDF Document</p>
                                                    <p className="text-[10px] text-gray-400 mt-0.5">Upload file</p>
                                                </div>
                                            </div>
                                            {newMaterial.type === 'pdf' && (
                                                <div className="absolute top-2 right-2 w-6 h-6 bg-[#0b2913] rounded-full flex items-center justify-center">
                                                    <Check className="w-4 h-4 text-white" />
                                                </div>
                                            )}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setNewMaterial({ ...newMaterial, type: 'video' })}
                                            className={`relative p-4 rounded-2xl border-2 transition-all group ${newMaterial.type === 'video' ? 'border-red-600 bg-gradient-to-br from-red-50 to-orange-50 shadow-lg shadow-red-600/10' : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50'}`}
                                        >
                                            <div className="flex flex-col items-center space-y-2">
                                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${newMaterial.type === 'video' ? 'bg-red-600 text-white scale-110' : 'bg-blue-50 text-blue-500 group-hover:scale-105'}`}>
                                                    <Youtube className="w-6 h-6" />
                                                </div>
                                                <div className="text-center">
                                                    <p className={`text-sm font-bold ${newMaterial.type === 'video' ? 'text-red-600' : 'text-gray-700'}`}>YouTube Video</p>
                                                    <p className="text-[10px] text-gray-400 mt-0.5">Paste link</p>
                                                </div>
                                            </div>
                                            {newMaterial.type === 'video' && (
                                                <div className="absolute top-2 right-2 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
                                                    <Check className="w-4 h-4 text-white" />
                                                </div>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Upload/Link Section */}
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2 mb-3">
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                                            {newMaterial.type === 'pdf' ? 'File Upload' : 'Video Link'}
                                        </span>
                                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                                    </div>

                                    {newMaterial.type === 'pdf' ? (
                                        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center justify-center hover:border-[#0b2913] hover:bg-gradient-to-br hover:from-green-50/50 hover:to-emerald-50/30 transition-all cursor-pointer group">
                                            <div className="relative mb-4">
                                                <div className="w-16 h-16 bg-gradient-to-br from-[#0b2913] to-[#1e4d2b] rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-xl">
                                                    <Upload className="w-8 h-8" />
                                                </div>
                                                <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-[#0b2913]">
                                                    <Plus className="w-4 h-4 text-[#0b2913]" />
                                                </div>
                                            </div>
                                            <span className="text-base font-bold text-gray-800 mb-1">Click to select PDF file</span>
                                            <span className="text-xs text-gray-400">Supported: .pdf • Max size: 10MB</span>
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-wider text-gray-600 ml-1 flex items-center">
                                                <Youtube className="w-3.5 h-3.5 mr-1.5" />
                                                YouTube URL
                                            </label>
                                            <div className="relative group">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded bg-red-50 flex items-center justify-center group-focus-within:bg-red-100 transition-colors">
                                                    <LinkIcon className="w-3 h-3 text-red-500" />
                                                </div>
                                                <input
                                                    type="url"
                                                    required
                                                    value={newMaterial.youtubeLink}
                                                    onChange={(e) => setNewMaterial({ ...newMaterial, youtubeLink: e.target.value })}
                                                    className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-red-500/10 focus:border-red-500 outline-none transition-all placeholder:text-gray-300 font-semibold text-gray-800 hover:border-gray-300 shadow-sm"
                                                    placeholder="https://youtube.com/watch?v=..."
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Description Section */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-gray-600 ml-1">Description (Optional)</label>
                                    <textarea
                                        rows="4"
                                        value={newMaterial.description}
                                        onChange={(e) => setNewMaterial({ ...newMaterial, description: e.target.value })}
                                        className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#0b2913]/10 focus:border-[#0b2913] outline-none transition-all placeholder:text-gray-300 font-medium text-gray-700 resize-none hover:border-gray-300 shadow-sm"
                                        placeholder="Add a brief description or summary of the content to help students understand what they'll learn..."
                                    ></textarea>
                                </div>
                            </div>

                            {/* Sticky Footer */}
                            <div className="p-6 border-t border-gray-100 bg-gray-50/80 backdrop-blur-sm z-20 rounded-b-[2rem]">
                                <button
                                    type="submit"
                                    className={`w-full py-4 text-white font-black text-base rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-xl flex items-center justify-center space-x-3 group ${newMaterial.type === 'pdf' ? 'bg-gradient-to-r from-[#0b2913] to-[#1e4d2b] hover:from-[#154d24] hover:to-[#2a6438] shadow-[#0b2913]/30' : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 shadow-red-600/30'}`}
                                >
                                    {newMaterial.type === 'pdf' ? (
                                        <>
                                            <Upload className="w-5 h-5 group-hover:translate-y-[-2px] transition-transform" />
                                            <span>Upload PDF Material</span>
                                        </>
                                    ) : (
                                        <>
                                            <Youtube className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                            <span>Add Video Lecture</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudyMaterial;
