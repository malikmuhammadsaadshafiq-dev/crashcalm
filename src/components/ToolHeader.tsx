'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface BreadcrumbItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export default function ToolHeader() {
  const pathname = usePathname();
  
  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const items: BreadcrumbItem[] = [
      { label: 'Home', href: '/', isActive: pathname === '/' }
    ];
    
    if (pathname === '/dashboard') {
      items.push({ label: 'Dashboard', href: '/dashboard', isActive: true });
    } else if (pathname && pathname !== '/') {
      const segment = pathname.split('/').pop() || '';
      const formatted = segment.charAt(0).toUpperCase() + segment.slice(1);
      items.push({ label: formatted, href: pathname, isActive: true });
    }
    
    return items;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col py-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
                style={{ backgroundColor: '#7C3AED' }}
              >
                <svg 
                  className="w-7 h-7 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
              </div>
              <div>
                <h1 
                  className="text-2xl font-bold tracking-tight"
                  style={{ 
                    color: '#7C3AED', 
                    fontFamily: "'Space Grotesk', sans-serif" 
                  }}
                >
                  CrashCalm
                </h1>
                <p 
                  className="text-sm text-gray-600 max-w-md mt-0.5"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Panic-soothing portfolio analyzer that shows your specific holdings always recov
                </p>
              </div>
            </div>
          </div>

          <nav aria-label="Breadcrumb">
            <ol 
              className="flex items-center space-x-2 text-sm"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {breadcrumbs.map((item, index) => (
                <li key={item.href} className="flex items-center">
                  {index > 0 && (
                    <span className="mx-2 text-gray-300">/</span>
                  )}
                  {item.isActive ? (
                    <span 
                      className="font-medium"
                      style={{ color: '#7C3AED' }}
                    >
                      {item.label}
                    </span>
                  ) : (
                    <Link 
                      href={item.href}
                      className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </header>
  );
}