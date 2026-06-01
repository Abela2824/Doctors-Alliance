import { Users, BedDouble, Activity, ShieldCheck, HeartPulse, Stethoscope, Microscope, CheckCircle2, PhoneCall } from 'lucide-react';

export function Stats() {
  const stats = [
    { value: "100+", label: "Inpatient Beds", icon: <BedDouble className="w-8 h-8 opacity-50" /> },
    { value: "30+", label: "Medical Specialties", icon: <Stethoscope className="w-8 h-8 opacity-50" /> },
    { value: "24/7", label: "Emergency & ICU", icon: <Activity className="w-8 h-8 opacity-50" /> },
    { value: "50+", label: "Expert Doctors", icon: <Users className="w-8 h-8 opacity-50" /> },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white" id="about">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <span className="text-primary-600 font-bold tracking-wider uppercase text-sm">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-800 mt-2 mb-6">Patient-Centered, Modern Healthcare Driven By Excellence</h2>
            <p className="text-slate-500 text-lg mb-8">
              Doctors Alliance General Hospital brings together Ethiopia's finest doctors, cutting-edge diagnostic technology, and a compassionate approach to provide outstanding healthcare outcomes.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {['Experienced Medical Team', 'Modern Infrastructure', 'Strategic Strategic Vision', 'Patient-Centered Care'].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-primary-500 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="bg-slate-50 rounded-3xl p-8 lg:p-12 border border-slate-200">
              <div className="grid grid-cols-2 gap-6 lg:gap-8">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center sm:text-left flex flex-col sm:flex-row items-center sm:items-start gap-4">
                    <div className="bg-white p-3 rounded-xl text-primary-600 shadow-sm border border-slate-200 shrink-0">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-display font-bold text-slate-800">{stat.value}</div>
                      <div className="text-sm font-medium text-slate-500 mt-1">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img src="https://doctorsalliance.org/wp-content/uploads/2026/04/photo_2026-04-06_11-21-49-1024x682.jpg" alt="Hospital Facility" className="rounded-2xl object-cover h-48 w-full shadow-md border border-slate-200" />
              <img src="https://doctorsalliance.org/wp-content/uploads/2026/04/photo_2026-04-06_11-21-25-1024x682.jpg" alt="Medical Equipment" className="rounded-2xl object-cover h-48 w-full shadow-md border border-slate-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Departments() {
  const departments = [
    { title: "General Services", desc: "Comprehensive inpatient and outpatient services.", icon: <Activity className="w-6 h-6" /> },
    { title: "Emergency & Trauma", desc: "Rapid response 24/7 care for critical conditions.", icon: <HeartPulse className="w-6 h-6" /> },
    { title: "Specialized Clinics", desc: "Pediatrics, Gynecology, Cardiology & more.", icon: <Stethoscope className="w-6 h-6" /> },
    { title: "Diagnostics & Imaging", desc: "Modern laboratory testing and medical imaging.", icon: <Microscope className="w-6 h-6" /> },
    { title: "Pharmacy Services", desc: "Fully stocked 24/7 internal pharmacy facility.", icon: <ShieldCheck className="w-6 h-6" /> },
    { title: "Telemedicine", desc: "Virtual consultations (In Development).", icon: <PhoneCall className="w-6 h-6" /> },
  ];

  return (
    <section className="py-16 sm:py-24 bg-transparent border-t border-slate-200" id="services">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-800 mb-6 flex items-center gap-2">
            Our Specialized Services
            <div className="h-px bg-slate-200 flex-grow ml-4 hidden sm:block"></div>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl">We provide a wide range of specialized medical services all under one roof to ensure comprehensive care.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-primary-300 transition-all group group-hover:shadow-md">
              <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                {dept.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-800 mb-1">{dept.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{dept.desc}</p>
              <a href="tel:6646" className="text-primary-600 font-semibold inline-flex items-center text-sm hover:text-primary-700">
                Book Open Appointment
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
