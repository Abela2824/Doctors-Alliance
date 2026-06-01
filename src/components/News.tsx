import { ArrowRight } from 'lucide-react';

export function News() {
  const articles = [
    {
      title: "Doctors Alliance General Hospital Launches Dialysis Service",
      category: "Service Update",
      date: "Oct 12, 2023",
      link: "https://doctorsalliance.org/doctors-alliance-general-hospital-launches-dialysis-service/",
      img: "https://doctorsalliance.org/wp-content/uploads/2026/04/photo_2026-04-06_16-17-13.jpg"
    },
    {
      title: "Modern Diagnostics in Ethiopia: How We’re Changing the Game",
      category: "Article",
      date: "Sep 28, 2023",
      link: "https://doctorsalliance.org/modern-diagnostics-in-ethiopia-how-were-changing-the-game/",
      img: "https://doctorsalliance.org/wp-content/uploads/2025/07/martha-dominguez-de-gouveia-KF-h9HMxRKg-unsplash-scaled.webp"
    },
    {
      title: "Doctors Alliance General Hospital Officially Inaugurated",
      category: "News",
      date: "Aug 15, 2023",
      link: "https://doctorsalliance.org/doctors-alliance-general-hospital-officially-inaugurated/",
      img: "https://doctorsalliance.org/wp-content/uploads/2026/02/8.jpg"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-transparent border-t border-slate-200" id="news">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div className="flex flex-col flex-grow">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-800 flex items-center gap-2">
              News & Updates
              <div className="h-px bg-slate-200 flex-grow ml-4 hidden sm:block"></div>
            </h2>
          </div>
          <a href="#" className="hidden sm:inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 whitespace-nowrap ml-4">
            View All News <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {articles.map((article, i) => (
            <a key={i} href={article.link} target="_blank" rel="noopener noreferrer" className="group block h-full">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-primary-300 hover:shadow-md transition-all h-full flex flex-col overflow-hidden">
                <div className="h-48 w-full overflow-hidden">
                  <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary-600">{article.category}</span>
                    <span className="text-xs font-medium text-slate-400">&bull;</span>
                    <span className="text-xs font-medium text-slate-500">{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-6 group-hover:text-primary-700 transition-colors">
                    {article.title}
                  </h3>
                  <div className="mt-auto flex items-center text-primary-600 font-semibold text-sm">
                    Read Full Article <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
