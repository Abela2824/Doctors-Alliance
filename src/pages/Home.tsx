import { Hero, QuickAccess } from '../components/Hero';
import { Departments } from '../components/About';

export function Home() {
  return (
    <>
      <Hero />
      <QuickAccess />
      <div className="py-8">
        <Departments />
      </div>
    </>
  );
}
