'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, BookOpen, Users, Star } from 'lucide-react';
import { popularTopics, typewriterProblems, recentArticles } from '@/lib/data';

export default function HomePage() {
  const [currentProblem, setCurrentProblem] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // Typewriter animation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProblem((prev) => (prev + 1) % typewriterProblems.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const formattedQuery = searchQuery.trim().toLowerCase().replace(/\s+/g, '-');
      router.push(`/how-to-get-rid-of/${formattedQuery}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            {/* Mascot/Emoji */}
            <div className="mb-8">
              <div className="text-6xl md:text-8xl mb-4 animate-bounce">
                🧹✨
              </div>
            </div>

            {/* Main Title with Typewriter Effect */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              How to Get Rid of{' '}
              <span className="text-primary-600 relative">
                {typewriterProblems[currentProblem]}
                <span className="absolute -right-1 top-0 animate-pulse">|</span>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Find fast, easy solutions to eliminate common problems from your home, health, and life.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
                <input
                  type="text"
                  placeholder="What do you want to get rid of? (e.g., ants, stress, clutter)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-300 rounded-full focus:border-primary-500 focus:outline-none shadow-lg"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-full transition-colors duration-200"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </form>

            {/* Quick Stats */}
            <div className="flex justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center">
                <BookOpen className="h-4 w-4 mr-2" />
                <span>100+ Solutions</span>
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                <span>Expert Tips</span>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-2" />
                <span>Proven Methods</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Topics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Topics
            </h2>
            <p className="text-xl text-gray-600">
              Solutions for the most common problems people want to solve
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {popularTopics.map((topic) => (
              <a
                key={topic.keyword}
                href={`/how-to-get-rid-of/${topic.keyword}`}
                className="group card hover:scale-105 transition-transform duration-200"
              >
                <div className="text-center">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
                    {topic.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {topic.searches.toLocaleString()} searches/month
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Solved Problems */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Recently Solved Problems
            </h2>
            <p className="text-xl text-gray-600">
              Latest guides and solutions from our experts
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {recentArticles.map((article, index) => (
              <article key={index} className="card group">
                <div className="mb-4">
                  <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-lg mb-4 flex items-center justify-center text-4xl">
                    {index === 0 ? '🐜' : index === 1 ? '📦' : '😰'}
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{article.date}</span>
                    <span className="mx-2">•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {article.excerpt}
                  </p>
                  <a
                    href={`/how-to-get-rid-of/${article.url.split('/').pop()?.replace('.html', '')}`}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold group-hover:translate-x-1 transition-transform duration-200"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Get Expert Help CTA */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Need Expert Help?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Can't find the solution you're looking for? Our team of experts is here to help with personalized advice and recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary">
              Ask an Expert
            </button>
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
              Browse All Solutions
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">How to Get Rid Of</h3>
              <p className="text-gray-400">
                Your trusted source for practical solutions to everyday problems.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Pest Control</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Health & Wellness</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Home & Garden</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Finance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Social Media</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Expert Directory</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Submit a Problem</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 How to Get Rid Of. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
} 