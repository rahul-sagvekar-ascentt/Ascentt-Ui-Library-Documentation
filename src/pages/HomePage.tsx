import React from 'react';
import { Link } from 'react-router-dom';
import { components } from '../data/components';

const HomePage: React.FC = () => {
  const buttonComponents = components.filter(c => c.category === 'Buttons');
  const inputComponents = components.filter(c => c.category === 'Inputs');
  const displayComponents = components.filter(c => c.category === 'Data Display');

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="py-20 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Ascent UI
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          A modern, accessible React component library built with TypeScript and styled with Tailwind CSS
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/button"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 font-medium transition-all shadow-md hover:shadow-lg uppercase text-sm tracking-wide"
          >
            Get Started →
          </Link>
          <a
            href="https://github.com"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 font-medium transition-colors uppercase text-sm tracking-wide"
          >
            View on GitHub
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center p-8 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg mb-4 text-2xl">
            ⚡
          </div>
          <h3 className="text-xl font-semibold mb-2">Fast & Lightweight</h3>
          <p className="text-gray-600">
            Optimized for performance with minimal bundle size
          </p>
        </div>
        
        <div className="text-center p-8 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg mb-4 text-2xl">
            📦
          </div>
          <h3 className="text-xl font-semibold mb-2">Comprehensive</h3>
          <p className="text-gray-600">
            12+ production-ready components for building modern UIs
          </p>
        </div>
        
        <div className="text-center p-8 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg mb-4 text-2xl">
            🎨
          </div>
          <h3 className="text-xl font-semibold mb-2">Customizable</h3>
          <p className="text-gray-600">
            Easily themed with Tailwind CSS and custom variants
          </p>
        </div>
      </section>

      {/* Component Categories */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Components</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Buttons */}
          <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 flex items-center gap-2">
              <span className="text-2xl">🔘</span> Buttons
            </h3>
            <ul className="space-y-2">
              {buttonComponents.map(comp => (
                <li key={comp.id}>
                  <Link 
                    to={comp.path} 
                    className="text-primary-500 hover:text-primary-600 hover:underline transition-colors"
                  >
                    {comp.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Inputs */}
          <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 flex items-center gap-2">
              <span className="text-2xl">📝</span> Inputs
            </h3>
            <ul className="space-y-2">
              {inputComponents.map(comp => (
                <li key={comp.id}>
                  <Link 
                    to={comp.path} 
                    className="text-primary-500 hover:text-primary-600 hover:underline transition-colors"
                  >
                    {comp.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Data Display */}
          <div className="p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 flex items-center gap-2">
              <span className="text-2xl">🎭</span> Data Display
            </h3>
            <ul className="space-y-2">
              {displayComponents.map(comp => (
                <li key={comp.id}>
                  <Link 
                    to={comp.path} 
                    className="text-primary-500 hover:text-primary-600 hover:underline transition-colors"
                  >
                    {comp.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Quick Start</h2>
        <div className="max-w-2xl mx-auto bg-gray-900 rounded-lg p-8 shadow-lg">
          <pre className="text-green-400 font-mono text-sm overflow-x-auto">
            <code>{`# Install the package
npm install @ascent/ui-library

# Import and use
import { Button } from '@ascent/ui-library';

function App() {
  return <Button>Click me</Button>;
}`}</code>
          </pre>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
