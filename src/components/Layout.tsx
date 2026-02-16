import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { components } from '../data/components';

const Layout: React.FC = () => {
  const location = useLocation();
  const categories = ['Buttons', 'Inputs', 'Data Display'];
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-8 h-16 flex items-center justify-between max-w-[1920px] mx-auto">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">Ascent UI</span>
          </Link>
          
          <nav className="flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
              Home
            </Link>
            <Link to="/button" className="text-gray-700 hover:text-primary-500 font-medium transition-colors">
              Components
            </Link>
          </nav>
        </div>
      </header>

      <div className="flex max-w-[1920px] mx-auto">
        {/* Sidebar */}
        {location.pathname !== '/' && (
          <aside className="w-64 bg-white border-r border-gray-200 fixed h-[calc(100vh-64px)] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
                Components
              </h2>
              
              {categories.map((category) => {
                const categoryComponents = components.filter(c => c.category === category);
                if (categoryComponents.length === 0) return null;
                
                return (
                  <div key={category} className="mb-6">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      {category}
                    </h3>
                    <ul className="space-y-1">
                      {categoryComponents.map((component) => (
                        <li key={component.id}>
                          <Link
                            to={component.path}
                            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                              location.pathname === component.path
                                ? 'bg-primary-50 text-primary-700'
                                : 'text-gray-700 hover:bg-gray-100'
                            }`}
                          >
                            {component.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main className={`flex-1 ${location.pathname !== '/' ? 'ml-64' : ''}`}>
          <div className="max-w-7xl mx-auto px-8 py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
