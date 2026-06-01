import { Stats } from '../components/About';

export function AboutUs() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 mb-12">
         <span className="text-primary-600 font-bold tracking-wider uppercase text-sm">Our Hospital</span>
         <h1 className="text-4xl font-display font-bold text-slate-800 mt-2 mb-4">About Doctors Alliance</h1>
         <p className="text-lg text-slate-600 max-w-3xl">
            Learn more about our mission, modern facilities, and the experienced medical team dedicated to providing world-class healthcare to all our patients.
         </p>
      </div>
      <Stats />
    </div>
  );
}
