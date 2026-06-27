import { Heart, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import type { Component } from '../data';

interface ComponentCardProps {
  component: Component;
  onClick: () => void;
}

function CategoryIcon({ category }: { category: string | null }) {
  return <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{category || 'Other'}</span>;
}

export function ComponentCard({ component, onClick }: ComponentCardProps) {
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(component.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 cursor-pointer"
    >
      {/* Preview area */}
      <div className="relative h-48 bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center overflow-hidden">
        <div className="scale-75 opacity-80 group-hover:scale-90 group-hover:opacity-100 transition-all duration-500">
          <div
            className="preview-wrapper"
            dangerouslySetInnerHTML={{ __html: component.previewCode || component.code }}
          />
        </div>
      </div>

      {/* Card content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
            {component.name}
          </h3>
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-500 hover:text-blue-600 transition-colors"
              title="Copy code"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handleLike}
              className={`p-1.5 rounded-lg transition-colors ${
                liked
                  ? 'bg-red-100 text-red-500'
                  : 'bg-slate-100 hover:bg-red-100 text-slate-500 hover:text-red-500'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 mb-3">{component.description}</p>

        <div className="flex items-center justify-between">
          <CategoryIcon category={component.category?.name || null} />

          {component.tags.length > 0 && (
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <span>{component.tags.slice(0, 2).join(', ')}</span>
            </div>
          )}
        </div>

        {component.isFeatured && (
          <div className="mt-3 flex items-center gap-1.5">
            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
