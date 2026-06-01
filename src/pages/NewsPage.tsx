import { News } from '../components/News';

export function NewsPage() {
  return (
    <div className="pt-24">
      <div className="max-w-7xl mx-auto px-4">
         <span className="text-primary-600 font-bold tracking-wider uppercase text-sm">Insights</span>
         <h1 className="text-4xl font-display font-bold text-slate-800 mt-2 mb-4">Hospital News & Updates</h1>
         <p className="text-lg text-slate-600 max-w-3xl">
            Stay up to date with the latest advancements, community medical outreach, and official announcements from Doctors Alliance.
         </p>
      </div>
      <News />
    </div>
  );
}
