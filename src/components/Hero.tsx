import { Calendar, PhoneCall, ArrowRight, ShieldPlus, Clock } from 'lucide-react';

export function Hero() {
  return (
    <section className="pt-32 pb-16 lg:pt-48 lg:pb-32 relative overflow-hidden bg-slate-900 border-b border-slate-200">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 z-0" 
        style={{ backgroundImage: `url('https://doctorsalliance.org/wp-content/uploads/2025/07/Asset-2@3x-j-scaled.jpg')` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent z-10"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm text-white font-medium text-sm mb-6 border border-white/20">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            <span>24/7 Emergency & ICU Facilities Open</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6 tracking-tight">
            Trusted Medical Care, Powered by Ethiopia's <span className="text-primary-300 relative inline-block">
              Finest Doctors
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-500/50" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent" />
              </svg>
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-primary-100 mb-10 max-w-2xl leading-relaxed opacity-90">
            We are committed to delivering world-class healthcare with a patient-centered approach. Modern infrastructure, experienced specialists, and compassion at every step.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="tel:6646" className="inline-flex items-center justify-center bg-primary-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary-600 transition-all shadow-lg hover:shadow-primary-500/30">
              <PhoneCall className="w-5 h-5 mr-2" />
              Call 6646 to Schedule
            </a>
            <a href="#services" className="inline-flex items-center justify-center border-2 border-white/30 bg-white/10 backdrop-blur-sm px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all text-white">
              View Specialties
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QuickAccess() {
  const cards = [
    {
      icon: <PhoneCall className="w-8 h-8 text-primary-600" />,
      title: "Need Emergency?",
      description: "Our 24/7 Emergency and Trauma care unit is always ready.",
      action: "Call 6646",
      link: "tel:6646",
      highlight: true
    },
    {
      icon: <Calendar className="w-8 h-8 text-primary-600" />,
      title: "Book an Appointment",
      description: "Schedule your visit with our specialized clinic consultants.",
      action: "Request Schedule",
      link: "tel:6646",
      highlight: false
    },
    {
      icon: <Clock className="w-8 h-8 text-primary-600" />,
      title: "Working Hours",
      description: "General Outpatient & Inpatient Services operate 24/7.",
      action: "View All Hours",
      link: "#",
      highlight: false
    }
  ];

  return (
    <section className="relative z-30 -mt-8 sm:-mt-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {cards.map((card, idx) => (
            <div key={idx} className={`bg-white rounded-r-lg p-6 shadow-xl border-l-4 transition-all hover:-translate-y-1 ${card.highlight ? 'border-primary-500' : 'border-primary-500'}`}>
              <div className={`w-16 h-16 rounded-lg flex items-center justify-center mb-6 py-2 px-2 ${card.highlight ? 'bg-primary-50' : 'bg-primary-50'}`}>
                {card.icon}
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Quick Access</p>
              <h3 className="text-xl font-display font-bold text-slate-800 mb-2">{card.title}</h3>
              <p className="text-slate-500 mb-6 flex-grow leading-relaxed">{card.description}</p>
              <a href={card.link} className={`inline-flex items-center font-bold text-lg ${card.highlight ? 'text-primary-500 underline decoration-primary-500/30' : 'text-primary-600 underline decoration-primary-500/30'}`}>
                {card.action}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
