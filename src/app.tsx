import { useState } from 'preact/hooks';
import { 
  ToggleLeft, 
  ToggleRight, 
  ShieldAlert, 
  Zap, 
  Search, 
  Plus, 
  Users, 
  Activity, 
  Server, 
  Filter,
  MoreHorizontal,
  GitMerge,
  Globe2
} from 'lucide-preact';

// --- MOCK DATA ---
const ENVIRONMENTS = ['Production', 'Staging', 'Development'];

const INITIAL_FLAGS = [
  {
    id: 'ff-user-profiles-v2',
    name: 'User Profiles v2',
    description: 'Enables the new React-based user profile dashboard.',
    enabled: true,
    rollout: 100,
    tags: ['frontend', 'core'],
    lastUpdated: '2 hours ago'
  },
  {
    id: 'ff-ai-recommendations',
    name: 'AI Recommendations',
    description: 'Experimental AI model for related product suggestions.',
    enabled: true,
    rollout: 15, // 15% of users
    tags: ['machine-learning', 'beta'],
    lastUpdated: '1 day ago'
  },
  {
    id: 'ff-stripe-checkout',
    name: 'New Stripe Checkout',
    description: 'Migration to the latest Stripe Elements UI.',
    enabled: false,
    rollout: 0,
    tags: ['billing', 'critical'],
    lastUpdated: '3 days ago'
  },
  {
    id: 'ff-dark-mode-force',
    name: 'Force Dark Mode',
    description: 'Overrides user settings to force dark mode globally.',
    enabled: false,
    rollout: 0,
    tags: ['ui', 'experimental'],
    lastUpdated: '1 week ago'
  }
];

// --- CUSTOM COMPONENTS ---

// Custom Animated Toggle Switch
const Switch = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
  <button 
    onClick={onChange}
    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-zinc-950 ${
      checked ? 'bg-indigo-500' : 'bg-zinc-700'
    }`}
  >
    <span 
      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`} 
    />
  </button>
);

// --- MAIN APP ---

export function App() {
  const [flags, setFlags] = useState(INITIAL_FLAGS);
  const [activeEnv, setActiveEnv] = useState('Production');
  const [search, setSearch] = useState('');

  const toggleFlag = (id: string) => {
    setFlags(flags.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
  };

  const activeCount = flags.filter(f => f.enabled).length;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col md:flex-row overflow-hidden selection:bg-indigo-500/30">
      
      {/* 1. SIDEBAR (Fixed left) */}
      <aside className="w-full md:w-64 bg-zinc-950 border-r border-zinc-800/60 flex flex-col z-20 shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-zinc-800/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <ToggleRight className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight">LaunchPad</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          <div className="px-3 mb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Features</div>
          <a href="#" className="flex items-center gap-3 px-3 py-2 bg-zinc-900/80 text-indigo-400 rounded-lg border border-zinc-800/50">
            <ToggleLeft className="w-4 h-4" />
            <span className="font-medium text-sm">Feature Flags</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 rounded-lg transition-colors">
            <Users className="w-4 h-4" />
            <span className="font-medium text-sm">Segments</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 rounded-lg transition-colors">
            <Activity className="w-4 h-4" />
            <span className="font-medium text-sm">Audit Log</span>
          </a>
          
          <div className="px-3 mt-8 mb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Configuration</div>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 rounded-lg transition-colors">
            <Server className="w-4 h-4" />
            <span className="font-medium text-sm">Environments</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50 rounded-lg transition-colors">
            <Zap className="w-4 h-4" />
            <span className="font-medium text-sm">API Keys</span>
          </a>
        </nav>
      </aside>

      {/* 2. MAIN CONTENT */}
      <main className="flex-1 flex flex-col min-w-0 bg-grid-pattern relative">
        {/* Subtle radial gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/80 to-zinc-950 pointer-events-none z-0" />

        {/* Top Header */}
        <header className="h-16 flex flex-wrap items-center justify-between px-6 lg:px-10 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-10">
          
          {/* Environment Selector */}
          <div className="flex items-center gap-2">
            <Globe2 className="w-4 h-4 text-zinc-400" />
            <div className="flex bg-zinc-900/50 p-1 rounded-lg border border-zinc-800">
              {ENVIRONMENTS.map(env => (
                <button
                  key={env}
                  onClick={() => setActiveEnv(env)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                    activeEnv === env 
                      ? 'bg-zinc-800 text-white shadow-sm' 
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50'
                  }`}
                >
                  {env}
                </button>
              ))}
            </div>
          </div>

          {/* Create Button */}
          <button className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg shadow-indigo-500/20 active:scale-95">
            <Plus className="w-4 h-4" />
            Create Flag
          </button>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 z-10 relative">
          
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-zinc-400 mb-2">
                  <Activity className="w-4 h-4" />
                  <h3 className="text-sm font-medium">Active Flags</h3>
                </div>
                <p className="text-3xl font-bold text-white">{activeCount} <span className="text-zinc-600 text-lg">/ {flags.length}</span></p>
              </div>
              <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-zinc-400 mb-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <h3 className="text-sm font-medium">Requests (24h)</h3>
                </div>
                <p className="text-3xl font-bold text-white">2.4M</p>
              </div>
              <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-xl p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-zinc-400 mb-2">
                  <ShieldAlert className="w-4 h-4 text-emerald-500" />
                  <h3 className="text-sm font-medium">System Health</h3>
                </div>
                <p className="text-3xl font-bold text-emerald-400">100%</p>
              </div>
            </div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-96">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Search flags by name or ID..." 
                  value={search}
                  onInput={(e: any) => setSearch(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-zinc-600"
                />
              </div>
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 px-4 py-2 rounded-lg text-sm font-medium text-zinc-300 transition-colors">
                <Filter className="w-4 h-4" />
                Filter tags
              </button>
            </div>

            {/* Flags List (Cards Layout for SaaS feel) */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {flags.filter(f => f.name.toLowerCase().includes(search.toLowerCase())).map((flag) => (
                <div key={flag.id} className="group bg-zinc-900/40 hover:bg-zinc-900/80 border border-zinc-800/60 hover:border-zinc-700 rounded-2xl p-6 transition-all duration-300 backdrop-blur-sm shadow-xl shadow-black/20 flex flex-col h-full">
                  
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">{flag.name}</h3>
                        <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${
                          flag.enabled ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-zinc-800 text-zinc-500 border-zinc-700'
                        }`}>
                          {flag.enabled ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-zinc-500 mb-3">{flag.id}</p>
                    </div>
                    
                    {/* The Custom Switch */}
                    <Switch 
                      checked={flag.enabled} 
                      onChange={() => toggleFlag(flag.id)} 
                    />
                  </div>

                  <p className="text-sm text-zinc-400 mb-6 flex-1">{flag.description}</p>

                  {/* Rollout Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-xs font-medium mb-2">
                      <span className="text-zinc-500">Rollout Audience</span>
                      <span className={flag.enabled ? 'text-indigo-400' : 'text-zinc-600'}>{flag.rollout}%</span>
                    </div>
                    <div className="w-full bg-zinc-950 rounded-full h-1.5 border border-zinc-800/50 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${flag.enabled ? 'bg-indigo-500' : 'bg-zinc-700'}`} 
                        style={{ width: `${flag.rollout}%` }}
                      />
                    </div>
                  </div>

                  {/* Footer (Tags & Meta) */}
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-800/60 mt-auto">
                    <div className="flex flex-wrap gap-2">
                      {flag.tags.map(tag => (
                        <span key={tag} className="flex items-center gap-1 px-2 py-1 bg-zinc-950 border border-zinc-800 text-zinc-400 rounded-md text-[11px] font-medium">
                          <GitMerge className="w-3 h-3 text-zinc-500" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-zinc-600 font-medium">Updated {flag.lastUpdated}</span>
                      <button className="text-zinc-500 hover:text-white transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
