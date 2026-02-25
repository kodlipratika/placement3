import { useNavigate } from 'react-router-dom';
import { Code, Video, BarChart3 } from 'lucide-react';

const features = [
  {
    icon: Code,
    title: 'Practice Problems',
    description: 'Sharpen your skills with curated coding challenges across data structures, algorithms, and more.',
  },
  {
    icon: Video,
    title: 'Mock Interviews',
    description: 'Simulate real interview scenarios with timed sessions and structured feedback.',
  },
  {
    icon: BarChart3,
    title: 'Track Progress',
    description: 'Monitor your improvement over time with detailed analytics and performance insights.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
        <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
          Ace Your <span className="text-primary">Placement</span>
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-xl">
          Practice, assess, and prepare for your dream job
        </p>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors cursor-pointer"
        >
          Get Started
          <span aria-hidden="true">&rarr;</span>
        </button>
      </section>

      {/* Features Grid */}
      <section className="bg-primary-50 py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold text-gray-900 mb-12">
            Everything you need to get placed
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col items-start"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-100 text-primary mb-4">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.
      </footer>
    </div>
  );
}
