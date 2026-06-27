export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
}

export interface Component {
  id: string;
  name: string;
  slug: string;
  description: string;
  code: string;
  previewCode: string | null;
  categoryId: string | null;
  authorName: string;
  authorEmail: string | null;
  tags: string[];
  viewsCount: number;
  likesCount: number;
  isFeatured: boolean;
  isApproved: boolean;
  createdAt: string;
  category?: Category;
}

export interface Contribution {
  id: string;
  name: string;
  description: string;
  code: string;
  previewCode: string | null;
  categoryId: string | null;
  contributorName: string;
  contributorEmail: string;
  tags: string[];
  status: 'pending' | 'approved' | 'rejected';
  adminNotes: string | null;
  createdAt: string;
  category?: Category;
}

export const categories: Category[] = [
  { id: '1', name: 'Buttons', slug: 'buttons', description: 'Interactive button components with various styles and states', icon: 'mouse-pointer-click' },
  { id: '2', name: 'Cards', slug: 'cards', description: 'Container components for displaying content in organized layouts', icon: 'credit-card' },
  { id: '3', name: 'Forms', slug: 'forms', description: 'Form elements including inputs, selects, and validation components', icon: 'text-cursor-input' },
  { id: '4', name: 'Navigation', slug: 'navigation', description: 'Navigation components like menus, breadcrumbs, and tabs', icon: 'navigation' },
  { id: '5', name: 'Feedback', slug: 'feedback', description: 'User feedback components like alerts, toasts, and modals', icon: 'message-circle' },
  { id: '6', name: 'Layout', slug: 'layout', description: 'Layout components for structuring page content', icon: 'layout' },
];

export const components: Component[] = [
  {
    id: '1',
    name: 'Gradient Button',
    slug: 'gradient-button',
    description: 'A beautiful gradient button with hover effects and multiple variants',
    code: `<button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
  {children || 'Gradient Button'}
</button>`,
    previewCode: `<button class="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
  Gradient Button
</button>`,
    categoryId: '1',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['button', 'gradient', 'cta', 'animated'],
    viewsCount: 1250,
    likesCount: 89,
    isFeatured: true,
    isApproved: true,
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    name: 'Feature Card',
    slug: 'feature-card',
    description: 'An elegant card component for showcasing features with icon, title, and description',
    code: `<div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100">
  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
    {icon}
  </div>
  <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
  <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
</div>`,
    previewCode: `<div class="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100 max-w-xs">
  <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
    <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
  </div>
  <h3 class="text-lg font-semibold text-gray-900 mb-2">Lightning Fast</h3>
  <p class="text-gray-600 text-sm leading-relaxed">Experience blazing fast performance with our optimized components.</p>
</div>`,
    categoryId: '2',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['card', 'feature', 'hover', 'elegant'],
    viewsCount: 980,
    likesCount: 72,
    isFeatured: true,
    isApproved: true,
    createdAt: '2024-01-16T14:20:00Z',
  },
  {
    id: '3',
    name: 'Floating Label Input',
    slug: 'floating-label-input',
    description: 'A modern input with floating label animation and validation states',
    code: `<div className="relative">
  <input
    type="text"
    id={id}
    className="peer w-full px-4 pt-5 pb-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-0 outline-none transition-colors text-gray-900"
    placeholder=" "
  />
  <label
    htmlFor={id}
    className="absolute left-4 top-2.5 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-blue-600"
  >
    {label}
  </label>
</div>`,
    previewCode: `<div class="relative w-64">
  <input
    type="text"
    class="peer w-full px-4 pt-5 pb-2 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:ring-0 outline-none transition-colors text-gray-900"
    placeholder=" "
  />
  <label class="absolute left-4 top-2.5 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2.5 peer-focus:text-sm peer-focus:text-blue-600">
    Your Email
  </label>
</div>`,
    categoryId: '3',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['input', 'form', 'floating', 'animated', 'validation'],
    viewsCount: 1450,
    likesCount: 95,
    isFeatured: true,
    isApproved: true,
    createdAt: '2024-01-17T09:15:00Z',
  },
  {
    id: '4',
    name: 'Breadcrumb Navigation',
    slug: 'breadcrumb-navigation',
    description: 'A clean breadcrumb navigation component with separators and current page indicator',
    code: `<nav className="flex items-center space-x-2 text-sm">
  {items.map((item, index) => (
    <React.Fragment key={index}>
      {index > 0 && <ChevronRight className="w-4 h-4 text-gray-400" />}
      {index === items.length - 1 ? (
        <span className="text-gray-900 font-medium">{item.label}</span>
      ) : (
        <a href={item.href} className="text-blue-600 hover:text-blue-800 transition-colors">
          {item.label}
        </a>
      )}
    </React.Fragment>
  ))}
</nav>`,
    previewCode: `<nav class="flex items-center space-x-2 text-sm">
  <a href="#" class="text-blue-600 hover:text-blue-800 transition-colors">Home</a>
  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
  <a href="#" class="text-blue-600 hover:text-blue-800 transition-colors">Products</a>
  <svg class="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
  <span class="text-gray-900 font-medium">Details</span>
</nav>`,
    categoryId: '4',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['navigation', 'breadcrumb', 'page', 'routing'],
    viewsCount: 760,
    likesCount: 45,
    isFeatured: false,
    isApproved: true,
    createdAt: '2024-01-18T11:45:00Z',
  },
  {
    id: '5',
    name: 'Dismissible Alert',
    slug: 'dismissible-alert',
    description: 'A dismissible alert component with different variants for success, warning, and error states',
    code: `<div className={\`flex items-start gap-3 p-4 rounded-xl border \${variantStyles[variant]} animate-slide-in\`}>
  <div className="flex-shrink-0">{icons[variant]}</div>
  <div className="flex-1">
    <h4 className="font-semibold">{title}</h4>
    <p className="text-sm opacity-90">{message}</p>
  </div>
  <button className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
    <X className="w-5 h-5" />
  </button>
</div>`,
    previewCode: `<div class="flex items-start gap-3 p-4 rounded-xl border bg-green-50 border-green-200 text-green-800 max-w-md">
  <div class="flex-shrink-0">
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
  </div>
  <div class="flex-1">
    <h4 class="font-semibold">Success!</h4>
    <p class="text-sm opacity-90">Your changes have been saved successfully.</p>
  </div>
  <button class="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
  </button>
</div>`,
    categoryId: '5',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['alert', 'notification', 'feedback', 'dismissible'],
    viewsCount: 890,
    likesCount: 67,
    isFeatured: true,
    isApproved: true,
    createdAt: '2024-01-19T16:00:00Z',
  },
  {
    id: '6',
    name: 'Animated Tabs',
    slug: 'animated-tabs',
    description: 'A tab component with smooth sliding animation and active state indicator',
    code: `<div className="bg-gray-100 p-1 rounded-xl inline-flex">
  <div className="relative flex">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className={\`px-4 py-2 text-sm font-medium rounded-lg transition-colors z-10 \${
          activeTab === tab.id ? 'text-white' : 'text-gray-600 hover:text-gray-900'
        }\`}
      >
        {tab.label}
      </button>
    ))}
    <div
      className="absolute top-0 left-0 h-full bg-blue-600 rounded-lg transition-all duration-300"
      style={{ width: '100%', transform: \`translateX(\${activeIndex * 100}%)\` }}
    />
  </div>
</div>`,
    previewCode: `<div class="bg-gray-100 p-1 rounded-xl inline-flex">
  <div class="relative flex">
    <button class="px-4 py-2 text-sm font-medium rounded-lg text-white bg-blue-600 transition-colors z-10">Overview</button>
    <button class="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:text-gray-900 transition-colors z-10">Features</button>
    <button class="px-4 py-2 text-sm font-medium rounded-lg text-gray-600 hover:text-gray-900 transition-colors z-10">Pricing</button>
  </div>
</div>`,
    categoryId: '4',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['tabs', 'navigation', 'animated', 'modern'],
    viewsCount: 670,
    likesCount: 51,
    isFeatured: false,
    isApproved: true,
    createdAt: '2024-01-20T08:30:00Z',
  },
  {
    id: '7',
    name: 'Centered Modal',
    slug: 'centered-modal',
    description: 'A centered modal dialog with backdrop blur and smooth entrance animation',
    code: `<div className="fixed inset-0 z-50 flex items-center justify-center">
  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
  <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 animate-scale-in">
    <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
      <X className="w-5 h-5" />
    </button>
    <h2 className="text-xl font-bold mb-2">{title}</h2>
    <p className="text-gray-600 mb-6">{content}</p>
    <div className="flex gap-3 justify-end">
      <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Confirm</button>
    </div>
  </div>
</div>`,
    previewCode: `<div class="relative bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
  <button class="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
  </button>
  <h2 class="text-xl font-bold mb-2">Confirm Action</h2>
  <p class="text-gray-600 mb-6">Are you sure you want to proceed? This action cannot be undone.</p>
  <div class="flex gap-3 justify-end">
    <button class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
    <button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Confirm</button>
  </div>
</div>`,
    categoryId: '5',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['modal', 'dialog', 'popup', 'animated'],
    viewsCount: 1100,
    likesCount: 78,
    isFeatured: false,
    isApproved: true,
    createdAt: '2024-01-21T13:00:00Z',
  },
  {
    id: '8',
    name: 'Avatar Stack',
    slug: 'avatar-stack',
    description: 'A stacked avatar group component showing multiple users with overlap effect',
    code: `<div className="flex -space-x-3">
  {avatars.slice(0, max).map((avatar, index) => (
    <img
      key={index}
      src={avatar.src}
      alt={avatar.name}
      className="w-10 h-10 rounded-full border-2 border-white object-cover hover:z-10 hover:scale-110 transition-transform"
      title={avatar.name}
    />
  ))}
  {avatars.length > max && (
    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-sm font-medium text-gray-600">
      +{avatars.length - max}
    </div>
  )}
</div>`,
    previewCode: `<div class="flex -space-x-3">
  <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=100&h=100&fit=crop" alt="User" class="w-10 h-10 rounded-full border-2 border-white object-cover" />
  <img src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop" alt="User" class="w-10 h-10 rounded-full border-2 border-white object-cover" />
  <img src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?w=100&h=100&fit=crop" alt="User" class="w-10 h-10 rounded-full border-2 border-white object-cover" />
  <div class="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-sm font-medium text-gray-600">+5</div>
</div>`,
    categoryId: '6',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['avatar', 'stack', 'group', 'users'],
    viewsCount: 520,
    likesCount: 38,
    isFeatured: false,
    isApproved: true,
    createdAt: '2024-01-22T10:20:00Z',
  },
  {
    id: '9',
    name: 'Pulse Badge',
    slug: 'pulse-badge',
    description: 'A notification badge with pulsing animation to draw attention',
    code: `<span className="relative inline-flex">
  <span className="absolute -top-1 -right-1 flex h-3 w-3">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
  </span>
  {children}
</span>`,
    previewCode: `<span class="relative inline-flex">
  <span class="absolute -top-1 -right-1 flex h-3 w-3">
    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
    <span class="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
  </span>
  <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
</span>`,
    categoryId: '5',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['badge', 'notification', 'animated', 'pulse'],
    viewsCount: 340,
    likesCount: 29,
    isFeatured: false,
    isApproved: true,
    createdAt: '2024-01-23T15:45:00Z',
  },
  {
    id: '10',
    name: 'Skeleton Loader',
    slug: 'skeleton-loader',
    description: 'A skeleton loading placeholder for content loading states',
    code: `<div className="animate-pulse space-y-4">
  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
  <div className="h-4 bg-gray-200 rounded w-full"></div>
  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
  <div className="h-32 bg-gray-200 rounded-xl"></div>
</div>`,
    previewCode: `<div class="animate-pulse space-y-4 w-64">
  <div class="h-4 bg-gray-200 rounded w-3/4"></div>
  <div class="h-4 bg-gray-200 rounded w-full"></div>
  <div class="h-4 bg-gray-200 rounded w-5/6"></div>
  <div class="h-32 bg-gray-200 rounded-xl"></div>
</div>`,
    categoryId: '6',
    authorName: 'UI Library Team',
    authorEmail: null,
    tags: ['skeleton', 'loader', 'loading', 'placeholder'],
    viewsCount: 890,
    likesCount: 62,
    isFeatured: false,
    isApproved: true,
    createdAt: '2024-01-24T09:00:00Z',
  },
];

// In-memory contributions storage (resets on page refresh)
export let contributions: Contribution[] = [];

export function addContribution(contribution: Omit<Contribution, 'id' | 'createdAt' | 'status' | 'adminNotes'>): Contribution {
  const newContribution: Contribution = {
    ...contribution,
    id: `${Date.now()}`,
    status: 'pending',
    adminNotes: null,
    createdAt: new Date().toISOString(),
  };
  contributions.push(newContribution);
  return newContribution;
}

export function getComponentsWithCategory(): Component[] {
  return components.map(component => ({
    ...component,
    category: categories.find(c => c.id === component.categoryId) || undefined,
  }));
}

export function getFeaturedComponents(): Component[] {
  return getComponentsWithCategory().filter(c => c.isFeatured);
}

export function searchComponents(query: string): Component[] {
  const lowerQuery = query.toLowerCase();
  return getComponentsWithCategory().filter(
    c =>
      c.name.toLowerCase().includes(lowerQuery) ||
      c.description.toLowerCase().includes(lowerQuery) ||
      c.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
}

export function filterByCategory(categoryId: string): Component[] {
  return getComponentsWithCategory().filter(c => c.categoryId === categoryId);
}
