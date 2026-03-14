import React, { useState, useReducer, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Search, X, Maximize2, Camera, User, Filter, LayoutGrid, HeartIcon } from 'lucide-react';
import useFetchPhotos from './hooks/useFetchPhotos';

const favoritesReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVORITE':
      const exists = state.some((fav) => fav.id === action.payload.id);
      let newState;
      if (exists) {
        newState = state.filter((fav) => fav.id !== action.payload.id);
      } else {
        newState = [...state, action.payload];
      }
      localStorage.setItem('favorites', JSON.stringify(newState));
      return newState;
    case 'INIT_FAVORITES':
      return action.payload;
    default:
      return state;
  }
};

const App = () => {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, dispatch] = useReducer(favoritesReducer, []);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'favorites'

  // Initialize favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      dispatch({ type: 'INIT_FAVORITES', payload: JSON.parse(savedFavorites) });
    }
  }, []);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    const baseList = activeTab === 'all' ? photos : favorites;
    return baseList.filter((photo) =>
      photo.author.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [photos, favorites, searchTerm, activeTab]);

  const toggleFavorite = (photo, e) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_FAVORITE', payload: photo });
  };

  const isFavorite = (photoId) => {
    return favorites.some((fav) => fav.id === photoId);
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-[#030712] space-y-4">
        <motion.div 
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1],
            borderRadius: ["20%", "50%", "20%"]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-t-indigo-500 border-r-purple-500 border-b-rose-500 border-l-transparent rounded-full"
        />
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="text-gray-400 font-medium tracking-widest uppercase text-sm"
        >
          Curating Excellence...
        </motion.p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#030712] text-rose-500 text-xl font-outfit">
        <div className="glass p-8 rounded-3xl border-rose-500/20 text-center">
          <X className="w-12 h-12 mx-auto mb-4" />
          <p>Unsplash API Error: {error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-6 py-2 bg-rose-500 text-white rounded-full text-sm">Retry Connection</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-outfit text-gray-100 selection:bg-indigo-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '-2s' }} />
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl relative">
        <header className="mb-16 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass border-white/10 text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-2"
          >
            <Camera className="w-3 h-3" />
            <span>Discover the Extraordinary</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-4"
          >
            Photo <span className="text-gradient">Gallery</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-light"
          >
            A curated collection of visual masterpieces from Unsplash. Exploring the intersection of light, shadow, and emotion.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto relative mt-12"
          >
            {/* Reduced glow to prevent "scattering" */}
            <div className="absolute inset-0 bg-indigo-500/5 rounded-2xl blur-lg" />
            <div className="relative glass rounded-2xl p-1 border-white/10 group focus-within:border-indigo-500/50 transition-colors duration-300 shadow-2xl shadow-indigo-500/10">
              <div className="flex items-center">
                <div className="pl-6 text-gray-400">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder="Search by author name..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="w-full px-4 py-4 bg-transparent border-none focus:outline-none text-lg placeholder:text-gray-600"
                />
                <div className="pr-2">
                  <div className="h-10 w-10 glass rounded-xl flex items-center justify-center text-gray-500">
                    <Filter className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tab Navigation */}
          <div className="flex justify-center mt-12">
            <div className="inline-flex glass p-1 rounded-2xl border-white/5">
              <button
                onClick={() => setActiveTab('all')}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl transition-all duration-300 ${
                  activeTab === 'all' 
                    ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white border border-white/10' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="font-medium">All Photos</span>
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl transition-all duration-300 ${
                  activeTab === 'favorites' 
                    ? 'bg-gradient-to-r from-rose-500/20 to-pink-500/20 text-rose-400 border border-rose-500/10' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <HeartIcon className={`w-4 h-4 ${activeTab === 'favorites' ? 'fill-current' : ''}`} />
                <span className="font-medium">Favorites ({favorites.length})</span>
              </button>
            </div>
          </div>
        </header>

        <div className="min-h-[400px]">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeTab} // Only remount on tab change, not on typing
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
            {filteredPhotos.length === 0 ? (
              <div className="text-center py-32 glass rounded-3xl border-dashed border-white/5 border-2">
                <div className="bg-gray-800/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-gray-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-300 mb-2">No masterpieces found</h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                  Try adjusting your search terms or exploring other categories.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredPhotos.map((photo, index) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    key={photo.id} 
                    onClick={() => setSelectedPhoto(photo)}
                    className="group relative cursor-pointer"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl glass border-white/5 group-hover:border-indigo-500/30 transition-colors duration-500">
                      <img
                        src={`https://picsum.photos/id/${photo.id}/500/625`}
                        alt={`By ${photo.author}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        loading="lazy"
                      />
                      
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                      
                      {/* Favorite Button */}
                      <button
                        onClick={(e) => toggleFavorite(photo, e)}
                        className={`absolute top-4 right-4 p-3 rounded-2xl backdrop-blur-md transition-all duration-300 ${
                          isFavorite(photo.id) 
                            ? 'bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]' 
                            : 'bg-black/20 text-white border border-white/10 hover:bg-black/40'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${isFavorite(photo.id) ? 'fill-current' : ''}`} />
                      </button>

                      {/* Content Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          <User className="w-3 h-3" />
                          <span>Photographer</span>
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold text-white truncate group-hover:text-indigo-200 transition-colors">
                          {photo.author}
                        </h2>
                        <div className="flex items-center justify-between mt-4 overflow-hidden h-0 group-hover:h-8 transition-all duration-500">
                             <div className="flex items-center space-x-3 text-gray-300 text-sm">
                                <Maximize2 className="w-4 h-4" />
                                <span>View Details</span>
                             </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full glass rounded-[40px] overflow-hidden border-white/10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-6 right-6 z-10 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors backdrop-blur-md"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
                <div className="md:w-2/3 bg-black/40 flex items-center justify-center overflow-hidden">
                  <motion.img
                    layoutId={`img-${selectedPhoto.id}`}
                    src={`https://picsum.photos/id/${selectedPhoto.id}/1200/800`}
                    className="w-full h-full object-contain"
                    alt={selectedPhoto.author}
                  />
                </div>
                
                <div className="md:w-1/3 p-8 md:p-12 flex flex-col justify-between space-y-8">
                  <div className="space-y-6">
                    <div>
                      <span className="text-indigo-400 text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Exhibition Identity</span>
                      <h2 className="text-4xl font-bold leading-tight">{selectedPhoto.author}</h2>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xl font-bold">
                          {selectedPhoto.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs uppercase font-bold tracking-wider leading-none mb-1">Artist Profile</p>
                          <p className="font-semibold text-gray-200">Verified Unsplash Author</p>
                        </div>
                      </div>

                      <div className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-4">
                        <p className="text-gray-400 text-sm leading-relaxed">
                          Capturing the raw beauty of the world through a lens of authenticity. This piece explores the dialogue between subject and environment.
                        </p>
                        <div className="flex flex-wrap gap-2 text-[10px] uppercase font-bold tracking-wider">
                          <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-gray-400">#Cinematic</span>
                          <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-gray-400">#Atmospheric</span>
                          <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-gray-400">#4K</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button 
                      onClick={(e) => toggleFavorite(selectedPhoto, e)}
                      className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-2xl font-bold transition-all duration-300 ${
                        isFavorite(selectedPhoto.id)
                          ? 'bg-rose-500 text-white shadow-[0_10px_30px_rgba(244,63,94,0.3)]'
                          : 'bg-white text-black hover:bg-gray-200 shadow-[0_10px_30px_rgba(255,255,255,0.1)]'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite(selectedPhoto.id) ? 'fill-current' : ''}`} />
                      <span>{isFavorite(selectedPhoto.id) ? 'Favorited' : 'Add to Collection'}</span>
                    </button>
                    <a 
                      href={`https://picsum.photos/id/${selectedPhoto.id}/1200/800`}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all flex items-center justify-center"
                    >
                      <Maximize2 className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-32 py-12 border-t border-white/5 text-center">
        <p className="text-gray-400 text-sm uppercase tracking-[0.3em] font-medium">
          Design & Engineered by <span className="text-white">Vaibhav Harit</span>
        </p>
      </footer>
    </div>
  );
};

export default App;
