import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Link as LinkIcon, ClipboardPaste, ArrowRight, FileText } from 'lucide-react';

export default function UploadModal({ onClose, onAddAsset }) {
  const [dragActive, setDragActive] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dropboxLink, setDropboxLink] = useState('');
  const [assetName, setAssetName] = useState('');

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handlePaste = useCallback((e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
            const blob = items[i].getAsFile();
            handleFile(blob);
            break;
        }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handlePaste]);

  const preventDefault = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleSubmit = () => {
    if (!imagePreview && !dropboxLink) return;
    
    // Simulate adding to Global App state immediately
    onAddAsset({
      id: Date.now(),
      name: assetName.trim() || (imageFile ? imageFile.name || '貼上的截圖.png' : '外部資產'),
      format: imageFile ? 'image' : 'link',
      size: imageFile ? `${(imageFile.size / 1024).toFixed(1)} KB` : '-',
      url: imagePreview || '', // Display local object URL for instant preview
      link: dropboxLink,
      tags: [new Date().toISOString().split('T')[0]]
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-dark-950/80 backdrop-blur-md"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative bg-dark-900/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] w-full max-w-lg shadow-[0_0_50px_rgba(99,102,241,0.15)] overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 pointer-events-none"></div>
        
        <div className="flex justify-between items-center p-6 border-b border-white/5 relative z-10">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ClipboardPaste size={22} className="text-primary-light" />
            新增截圖資產
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white bg-dark-800/50 hover:bg-dark-700/80 p-2.5 rounded-full transition-all border border-transparent hover:border-white/10">
            <X size={18} />
          </button>
        </div>
        
        <div className="p-8 relative z-10">
          {!imagePreview ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center transition-all duration-300 relative overflow-hidden group
                ${dragActive ? 'border-primary bg-primary/5 glow-primary scale-[1.02]' : 'border-dark-600 hover:border-primary/50 hover:bg-dark-800/50'}`}
              onDragEnter={(e) => { preventDefault(e); setDragActive(true); }}
              onDragLeave={(e) => { preventDefault(e); setDragActive(false); }}
              onDragOver={preventDefault}
              onDrop={handleDrop}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              <motion.div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-dark-800 to-dark-700 border border-white/5 flex items-center justify-center mb-6 shadow-xl group-hover:-translate-y-2 transition-transform duration-300">
                <ClipboardPaste size={32} className={`transition-colors duration-300 ${dragActive ? 'text-primary' : 'text-gray-400 group-hover:text-primary-light'}`} />
              </motion.div>
              <h3 className="text-xl font-semibold text-white mb-2 tracking-wide">貼上 (Ctrl+V) 或拖曳截圖</h3>
              <p className="text-sm text-gray-400 text-center max-w-[280px]">
                直接在畫面貼上剪貼簿中的截圖圖像，快速建立新的畫布圖資。
              </p>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 rounded-3xl overflow-hidden border border-white/10 relative group shadow-2xl">
               <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
               <button onClick={() => {setImagePreview(null); setImageFile(null);}} className="absolute top-4 right-4 bg-dark-950/80 backdrop-blur-md p-2.5 rounded-full text-white hover:bg-red-500/90 hover:text-white transition-all shadow-xl hover:scale-110">
                 <X size={16} />
               </button>
            </motion.div>
          )}
          
          <div className="mt-6 flex flex-col gap-4">
              <div className="relative group">
                <FileText size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary-light transition-colors" />
                <input 
                  type="text" 
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                  placeholder="為此素材輸入易記的名稱 (選填)"
                  className="w-full bg-dark-950 border border-white/5 rounded-2xl pl-12 pr-4 py-3.5 text-gray-200 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-inner placeholder-gray-600"
                />
              </div>
              
              <div className="relative group">
                <LinkIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent-light transition-colors" />
                <input 
                  type="text" 
                  value={dropboxLink}
                  onChange={(e) => setDropboxLink(e.target.value)}
                  placeholder="附上 Dropbox 壓縮包或原始檔連結 (選填)"
                  className="w-full bg-dark-950 border border-white/5 rounded-2xl pl-12 pr-4 py-3.5 text-gray-200 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all shadow-inner placeholder-gray-600"
                />
              </div>
              
              <motion.button 
                whileHover={imagePreview || dropboxLink ? { scale: 1.02 } : {}}
                whileTap={imagePreview || dropboxLink ? { scale: 0.98 } : {}}
                onClick={handleSubmit}
                disabled={!imagePreview && !dropboxLink}
                className="w-full bg-gradient-to-r from-primary to-accent-hover text-white py-4 rounded-2xl font-bold tracking-wide shadow-lg glow-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all flex items-center justify-center gap-2"
              >
                立即建立資產卡片
                <ArrowRight size={18} />
              </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
