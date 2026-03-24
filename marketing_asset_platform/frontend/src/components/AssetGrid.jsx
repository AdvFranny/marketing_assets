import React from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Video, Package, Play, ExternalLink, Trash2 } from 'lucide-react';

export default function AssetGrid({ assets, onDelete, readOnly = false }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {assets.map((asset, i) => (
        <motion.div 
          key={asset.id}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.4 }}
          whileHover={{ y: -5 }}
          className="bg-dark-800/60 backdrop-blur border border-dark-border rounded-2xl overflow-hidden hover:border-primary/40 transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-primary/10 flex flex-col"
        >
          <div className="h-48 bg-dark-900 relative flex items-center justify-center overflow-hidden shrink-0">
             {(asset.format === 'image' || asset.format === 'video') && asset.url ? (
               <>
                 <img src={asset.url} alt={asset.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out opacity-80 group-hover:opacity-100" />
                 {asset.format === 'video' && (
                   <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center text-white backdrop-blur pl-1 shadow-lg glow-primary">
                       <Play fill="currentColor" size={20} />
                     </div>
                   </div>
                 )}
               </>
             ) : (
               <div className="text-gray-600 group-hover:text-primary transition-colors duration-300">
                 <Package size={56} strokeWidth={1.5} />
               </div>
             )}
             
             {/* Gradient overlay at bottom of image for text readability if needed */}
             <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-dark-800/90 to-transparent pointer-events-none"></div>
             
             <div className="absolute top-3 right-3 flex items-center gap-2">
               {!readOnly && (
                 <button 
                   onClick={(e) => { e.stopPropagation(); onDelete(asset.id); }}
                   className="bg-dark-950/80 backdrop-blur text-gray-400 hover:text-red-400 hover:bg-red-500/10 p-1.5 rounded-full border border-white/10 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100"
                   title="刪除資產"
                 >
                   <Trash2 size={14} />
                 </button>
               )}
             </div>
          </div>

          <div className="p-5 flex flex-col justify-between flex-1 relative z-10 bg-gradient-to-b from-dark-800/50 to-dark-900/50">
            <div>
              <p className="font-semibold text-gray-100 mb-1 truncate group-hover:text-white transition-colors" title={asset.name}>{asset.name}</p>
              <p className="text-xs text-gray-500 mb-4">{asset.size}</p>
            </div>
            
            <div className="flex justify-between items-center mt-auto pt-3 border-t border-white/5">
              <div className="flex gap-2 flex-wrap">
                {asset.tags.map(tag => (
                  <span key={tag} className="bg-primary/10 border border-primary/20 text-primary-light px-2.5 py-1 flex items-center rounded-lg text-[10px] uppercase font-bold tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
              
              {asset.link && (
                <a 
                  href={asset.link} 
                  target="_blank" 
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 bg-primary/20 border border-primary/30 hover:bg-primary text-primary-light hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 shadow-lg shadow-primary/10 group-hover:glow-primary"
                >
                  <ExternalLink size={14} />
                  View Source File
                </a>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
