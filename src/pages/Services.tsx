import { Departments } from '../components/About';

export function Services() {
  return (
    <div className="pt-24">
      <div className="max-w-7xl mx-auto px-4">
         <span className="text-primary-600 font-bold tracking-wider uppercase text-sm">Medical Care</span>
         <h1 className="text-4xl font-display font-bold text-slate-800 mt-2 mb-4">Our Specialties & Services</h1>
         <p className="text-lg text-slate-600 max-w-3xl">
            We offer a comprehensive range of medical services to ensure that every patient receives the specialized care they deeply need under one roof.
         </p>
      </div>
      <Departments />
    </div>
  );
}
