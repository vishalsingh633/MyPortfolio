import { X, Copy, Check, Heart } from 'lucide-react';
import { useState } from 'react';
import type { Component } from '../data';

interface ComponentDetailProps {
  component: Component;
  onClose: () => void;
}

export function ComponentDetail({ component, onClose }: ComponentDetailProps) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');

  const handleCopy = () => {
    navigator.clipboard.writeText(component.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-bold text-slate-900">{component.name}</h2>
                {component.isFeatured && (
                  <span className="px-2.5 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
                    Featured
                  </span>
                )}
              </div>
              <p className="text-slate-600">{component.description}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 px-6 pt-4 border-b border-slate-200 bg-slate-50">
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'preview'
                  ? 'bg-white text-slate-900 border border-b-white -mb-px'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Preview
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === 'code'
                  ? 'bg-white text-slate-900 border border-b-white -mb-px'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Code
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {activeTab === 'preview' ? (
              <div className="p-12 bg-gradient-to-br from-slate-50 via-white to-blue-50 min-h-[300px] flex items-center justify-center">
                <div
                  className="preview-wrapper"
                  dangerouslySetInnerHTML={{ __html: component.previewCode || component.code }}
                />
              </div>
            ) : (
              <div className="p-6">
                <pre className="bg-slate-900 text-slate-100 p-6 rounded-xl overflow-x-auto text-sm font-mono">
                  <code>{component.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Tags and Category */}
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50">
            <div className="flex flex-wrap items-center gap-2">
              {component.category && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  {component.category.name}
                </span>
              )}
              {component.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-slate-200 text-slate-600 text-sm rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-slate-200 bg-white">
            <div className="text-sm text-slate-500">
              By <span className="font-medium text-slate-700">{component.authorName}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors ${
                  liked
                    ? 'bg-red-100 text-red-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-red-100 hover:text-red-600'
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                <span>{liked ? component.likesCount + 1 : component.likesCount}</span>
              </button>
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Code'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
