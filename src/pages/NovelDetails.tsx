import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, BookOpen, Clock, Eye, List, Share2, Bookmark } from 'lucide-react';
import { novels } from '../data/novels';
import { chapters } from '../data/chapters';

export default function NovelDetails() {
    const { novelId } = useParams();
    const novel = novels.find(n => n.id === Number(novelId));

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!novel) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-white">
                <h1 className="text-2xl font-bold mb-4">Novel not found</h1>
                <Link to="/" className="text-brand-purple hover:underline">Return Home</Link>
            </div>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-slate-100">
            {/* Novel Header Info */}
            <div className="flex flex-col md:flex-row gap-8 mb-12">
                {/* Cover Image */}
                <div className="flex-shrink-0 w-full md:w-72 lg:w-80">
                    <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 relative group">
                        <img
                            src={novel.image}
                            alt={novel.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Link
                                to={`/novel/${novel.id}/chapter/1`}
                                className="bg-brand-purple text-white px-6 py-2 rounded-lg font-bold hover:bg-brand-accent transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                            >
                                Read Chapter 1
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Info */}
                <div className="flex-1">
                    <div className="mb-4">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{novel.title}</h1>
                        <p className="text-slate-400 text-lg">by {novel.author}</p>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-6 text-sm text-slate-300">
                        <div className="flex items-center gap-1">
                            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                            <span className="font-bold text-white text-lg">{novel.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <List className="w-5 h-5 text-brand-purple" />
                            <span>{chapters.length} Chapters</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Eye className="w-5 h-5 text-blue-400" />
                            <span>{novel.views} Views</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-5 h-5 text-green-400" />
                            <span>{novel.status}</span>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                        {novel.genres.map((genre, idx) => (
                            <span key={idx} className="px-3 py-1 rounded-full bg-slate-800 text-xs font-medium text-slate-300 border border-slate-700">
                                {genre}
                            </span>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-3 mb-8">
                        <Link
                            to={`/novel/${novel.id}/chapter/1`}
                            className="flex items-center gap-2 px-8 py-3 bg-brand-purple hover:bg-brand-accent text-white rounded-lg font-bold transition-all hover:scale-105"
                        >
                            <BookOpen className="w-5 h-5" />
                            Read First Chapter
                        </Link>
                        <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors border border-slate-700">
                            <Bookmark className="w-5 h-5" />
                            Bookmark
                        </button>
                        <button className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors border border-slate-700">
                            <Share2 className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="bg-brand-card p-6 rounded-xl border border-white/5">
                        <h3 className="text-lg font-bold text-white mb-3">Synopsis</h3>
                        <p className="text-slate-300 leading-relaxed whitespace-pre-line">
                            {novel.description}
                        </p>
                    </div>
                </div>
            </div>

            {/* Chapter List */}
            <div className="bg-brand-card rounded-xl border border-white/5 overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white">Chapter List</h3>
                    <span className="text-sm text-slate-400">{chapters.length} Chapters</span>
                </div>

                <div className="grid gap-px bg-slate-800/50">
                    {chapters.map((chapter) => (
                        <Link
                            key={chapter.id}
                            to={`/novel/${novel.id}/chapter/${chapter.id}`}
                            className="flex items-center justify-between p-4 bg-brand-card hover:bg-brand-hover transition-colors group"
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-slate-500 font-mono text-sm w-8">#{chapter.id}</span>
                                <span className="font-medium text-slate-200 group-hover:text-brand-purple transition-colors">
                                    {chapter.title}
                                </span>
                            </div>
                            <span className="text-xs text-slate-500">Free</span>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
