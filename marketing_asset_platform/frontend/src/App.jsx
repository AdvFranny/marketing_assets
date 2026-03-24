import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Search, Image as ImageIcon, ShieldCheck, ArrowLeft, Lock } from 'lucide-react';
import AssetGrid from './components/AssetGrid';
import UploadModal from './components/UploadModal';

const initialAssets = [
  { id: 1, name: 'hero-banner-spring.jpg', format: 'image', size: '2.4 MB', url: 'https://images.unsplash.com/photo-1542314831-c6a4d14205c1?auto=format&fit=crop&q=80&w=800', link: 'https://dropbox.com/', tags: ['campaign', 'spring'] },
  { id: 2, name: 'product-demo.mp4', format: 'video', size: '14.2 MB', url: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80', link: '', tags: ['social', 'motion'] },
  { id: 3, name: 'logo-pack.zip', format: 'archive', size: '500 KB', url: '', link: 'https://dropbox.com/', tags: ['branding'] },
];

function Dashboard({ readOnly, assets, setAssets }) {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  
  const handleAddAsset = (newAsset) => {
    setAssets([newAsset, ...assets]);
    setIsUploadOpen(false);
  };

  const handleDeleteAsset = (id) => {
    setAssets(assets.filter(asset => asset.id !== id));
  };
  
  const filteredAssets = assets.filter(asset => {
    const q = searchQuery.toLowerCase();
    return asset.name.toLowerCase().includes(q) || asset.tags.some(tag => tag.toLowerCase().includes(q));
  });

  return (
    <div className="relative min-h-screen">
      <header className="sticky top-0 z-40 glass-panel border-b-0 shadow-2xl mb-10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-8 py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
              <motion.span 
                whileHover={{ scale: 1.05, rotate: 5 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent-hover flex items-center justify-center glow-primary shadow-xl"
              >
                <ImageIcon size={20} className="text-white" />
              </motion.span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                Marketing Assets
              </span>
              {readOnly && (
                <span className="ml-2 bg-dark-800 border border-white/5 text-gray-400 text-xs px-2.5 py-1 rounded-full font-medium">Public View</span>
              )}
            </h1>
            <p className="text-gray-400 mt-1 sm:ml-14 text-sm font-medium">Browse and search available campaign materials</p>
          </div>
          
          <div className="flex items-center gap-4">
            {!readOnly && (
              <>
                <Link to="/" className="text-gray-400 hover:text-white flex items-center gap-1 text-sm font-semibold transition-colors mr-4 group">
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                  檢視公開前台
                </Link>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsUploadOpen(true)}
                  className="bg-gradient-to-r from-primary to-accent-hover text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-medium transition-all shadow-lg glow-primary relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
                  <Upload size={18} className="relative z-10" />
                  <span className="relative z-10">新增截圖與連結</span>
                </motion.button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 pb-12">
        <div className="flex flex-col md:flex-row gap-4 mb-10 items-center">
          <div className="relative w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜尋素材名稱或標籤..." 
              className="w-full bg-dark-900/50 border border-dark-border rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-gray-200 placeholder-gray-500 shadow-inner"
            />
          </div>
        </div>

        <AssetGrid assets={filteredAssets} onDelete={handleDeleteAsset} readOnly={readOnly} />
      </main>

      <AnimatePresence>
        {!readOnly && isUploadOpen && <UploadModal onClose={() => setIsUploadOpen(false)} onAddAsset={handleAddAsset} />}
      </AnimatePresence>
    </div>
  );
}

function AdminRoute({ isAuthenticated, setIsAuthenticated, assets, setAssets }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-dark-950">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-dark-950 to-accent/10 pointer-events-none"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-dark-900 border border-white/10 p-10 rounded-[2rem] w-full max-w-md shadow-[0_0_50px_rgba(99,102,241,0.15)] relative z-10 backdrop-blur-xl"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/20 text-primary-light rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg glow-primary">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 tracking-wide">管理員登入</h2>
            <p className="text-sm text-gray-400">請輸入專屬密碼以進入高級素材編輯室</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="relative group">
              <Lock size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-primary-light'}`} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="測試階段密碼：admin123"
                className={`w-full bg-dark-950 border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none transition-all shadow-inner placeholder-gray-600 ${
                  error ? 'border-red-500/50 focus:border-red-500' : 'border-white/5 focus:border-primary/50 focus:ring-1 focus:ring-primary/50'
                }`}
                autoFocus
              />
            </div>
            {error && <motion.p initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} className="text-red-400 text-xs px-2 font-medium">通行碼錯誤，請再試一次</motion.p>}
            
            <button 
              type="submit"
              className="mt-4 w-full bg-gradient-to-r from-primary to-accent-hover text-white py-4 rounded-xl font-bold tracking-wide shadow-lg hover:glow-primary transition-all flex items-center justify-center gap-2"
            >
              進入編輯模式
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-white/5">
            <Link to="/" className="text-gray-500 hover:text-white text-sm transition-colors flex items-center justify-center gap-1 group">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 返回唯讀前台
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return <Dashboard readOnly={false} assets={assets} setAssets={setAssets} />;
}

export default function App() {
  const [assets, setAssets] = useState(() => {
    const saved = localStorage.getItem('marketing_assets');
    return saved ? JSON.parse(saved) : initialAssets;
  });
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    localStorage.setItem('marketing_assets', JSON.stringify(assets));
  }, [assets]);

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Dashboard readOnly={true} assets={assets} setAssets={setAssets} />} />
        <Route path="/admin" element={
          <AdminRoute 
            isAuthenticated={isAuthenticated} 
            setIsAuthenticated={setIsAuthenticated} 
            assets={assets} 
            setAssets={setAssets} 
          />
        } />
      </Routes>
    </HashRouter>
  );
}
