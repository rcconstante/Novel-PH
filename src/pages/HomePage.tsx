import HeroSection from '../components/novel/HeroSection';
import PopularToday from '../components/novel/PopularToday';
import LatestUpdates from '../components/novel/LatestUpdates';
import Sidebar from '../components/novel/Sidebar';

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <HeroSection />

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 min-w-0">
          <PopularToday />
          <LatestUpdates />
        </div>

        <Sidebar />
      </div>
    </main>
  );
}
