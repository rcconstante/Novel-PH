import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { chapters } from '../data/chapters';

export default function NovelReader() {
  const { novelId, chapterId } = useParams();
  const navigate = useNavigate();
  const currentChapterNum = parseInt(chapterId || '1');
  const chapter = chapters.find(c => c.id === currentChapterNum);
  const nid = novelId || '1'; // Default to 1 if missing

  // Scroll to top when chapter changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [chapterId]);

  if (!chapter) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Kabanata Hindi Nahanap</h1>
          <Link to={`/novel/${nid}`} className="text-brand-purple hover:underline">Bumalik sa Novel</Link>
        </div>
      </main>
    );
  }

  const hasNext = currentChapterNum < chapters.length;
  const hasPrev = currentChapterNum > 1;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-8">
        <Link to={`/novel/${nid}`} className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ChevronLeft className="w-4 h-4" />
          <span className="font-semibold">ANG SAMPUNG NAPILI</span>
        </Link>
      </div>

      <article className="bg-brand-card rounded-2xl shadow-xl border border-white/5 overflow-hidden">
        <div className="p-6 sm:p-10 md:p-12">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-lg bg-brand-purple/10 text-sm font-bold text-brand-purple mb-4 uppercase tracking-wider">
              Kabanata {chapter.id}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
              {chapter.title}
            </h1>
          </div>

          <div className="prose prose-lg prose-invert max-w-none prose-p:text-gray-300 prose-headings:text-white">
            {chapter.content.map((paragraph, index) => (
              <p
                key={index}
                className="leading-relaxed mb-6"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-white/10">
            <div className="flex items-center justify-between flex-wrap gap-4">
              {hasPrev ? (
                <button
                  onClick={() => navigate(`/novel/${nid}/chapter/${currentChapterNum - 1}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-hover hover:bg-white/10 text-white font-semibold transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Nakaraang Kabanata
                </button>
              ) : (
                <div />
              )}

              <span className="text-sm font-semibold text-gray-500">
                Kabanata {chapter.id} ng {chapters.length}
              </span>

              {hasNext ? (
                <button
                  onClick={() => navigate(`/novel/${nid}/chapter/${currentChapterNum + 1}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-purple hover:bg-brand-accent text-white font-semibold shadow-lg shadow-brand-purple/20 transition-all hover:shadow-brand-purple/40"
                >
                  Susunod na Kabanata
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <div className="text-sm font-semibold text-gray-500 px-6 py-3">
                  Latest Chapter
                </div>
              )}
            </div>
          </div>
        </div>
      </article>

      <div className="mt-8 text-center">
        <Link to={`/novel/${nid}`} className="text-gray-400 hover:text-white font-semibold transition-colors">
          Bumalik sa Pahina ng Nobela
        </Link>
      </div>
    </main>
  );
}
