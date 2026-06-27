import { useState, useMemo } from 'react';
import { ComponentCard } from '../components/ComponentCard';
import { ComponentDetail } from '../components/ComponentDetail';
import { Sparkles, Filter, ChevronDown, X } from 'lucide-react';
import { categories, getComponentsWithCategory } from '../data';
import type { Component } from '../data';

interface HomePageProps {
  searchQuery: string;
}

export function HomePage({ searchQuery }: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedComponent, setSelectedComponent] = useState<Component | null>(null);

  const filteredComponents = useMemo(() => {
    let result = getComponentsWithCategory();

    if (selectedCategory) {
      result = result.filter(c => c.categoryId === selectedCategory);
    }

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        c =>
          c.name.toLowerCase().includes(lowerQuery) ||
          c.description.toLowerCase().includes(lowerQuery) ||
          c.tags.some(t => t.toLowerCase().includes(lowerQuery))
      );
    }

    return result.sort((a, b) => {
      if (a.isFeatured && !b.isFeatured) return -1;
      if (!a.isFeatured && b.isFeatured) return 1;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [searchQuery, selectedCategory]);

  const featuredCount = filteredComponents.filter(c => c.isFeatured).length;

  return (
    <div>
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-blue-600 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          {featuredCount} Featured Components
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
          Beautiful React Components
          <span className="block text-blue-600">Built by the Community</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Explore our curated collection of modern, production-ready React components.
          Copy and paste into your project, or contribute your own!
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <select
            value={selectedCategory || ''}
            onChange={(e) => setSelectedCategory(e.target.value || null)}
            className="pl-10 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 appearance-none cursor-pointer hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>

        {selectedCategory && (
          <button
            onClick={() => setSelectedCategory(null)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
          >
            <span>{categories.find(c => c.id === selectedCategory)?.name}</span>
            <X className="w-3.5 h-3.5" />
          </button>
        )}

        <div className="ml-auto text-sm text-slate-500">
          {filteredComponents.length} component{filteredComponents.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Component Grid */}
      {filteredComponents.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Filter className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">No components found</h3>
          <p className="text-slate-600">
            {searchQuery
              ? 'Try a different search term'
              : 'Be the first to contribute a component!'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredComponents.map((component) => (
            <ComponentCard
              key={component.id}
              component={component}
              onClick={() => setSelectedComponent(component)}
            />
          ))}
        </div>
      )}

      {/* Component Detail Modal */}
      {selectedComponent && (
        <ComponentDetail
          component={selectedComponent}
          onClose={() => setSelectedComponent(null)}
        />
      )}
    </div>
  );
}
