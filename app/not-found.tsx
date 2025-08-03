'use client';

import Link from 'next/link';
import { Search, Home, ArrowLeft } from 'lucide-react';
import { popularTopics } from '@/lib/data';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* 404 Icon */}
        <div className="text-8xl mb-8 animate-bounce">
          🔍
        </div>
        
        {/* Main Content */}
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          Oops! Page Not Found
        </h1>
        
        <p className="text-xl text-gray-600 mb-8">
          We couldn't find the solution you're looking for. But don't worry - we have plenty of other helpful guides!
        </p>
        
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
            <input
              type="text"
              placeholder="What do you want to get rid of?"
              className="w-full pl-12 pr-4 py-3 text-lg border-2 border-gray-300 rounded-full focus:border-primary-500 focus:outline-none shadow-lg"
            />
          </div>
        </div>
        
        {/* Popular Topics */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Popular Solutions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {popularTopics.slice(0, 8).map((topic) => (
              <Link
                key={topic.keyword}
                href={`/how-to-get-rid-of/${topic.keyword}`}
                className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="text-2xl mb-2">{topic.icon}</div>
                <div className="text-sm font-semibold text-gray-900">
                  {topic.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            <Home className="h-5 w-5 mr-2" />
            Go Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Go Back
          </button>
        </div>
        
        {/* Help Text */}
        <p className="text-gray-500 mt-8 text-sm">
          Can't find what you're looking for?{' '}
          <Link href="/" className="text-primary-600 hover:text-primary-700 underline">
            Browse all our solutions
          </Link>
        </p>
      </div>
    </div>
  );
} 