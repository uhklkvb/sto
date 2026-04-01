import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Store, User, Search, Menu, X, Plus, Trash2, ChevronRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { MOCK_SHOPS, MOCK_PRODUCTS } from './constants';
import { Product, Shop, CartItem } from './types';

// --- Components ---

const Navbar = ({ cartCount }: { cartCount: number }) => {
  return (
    <nav className="sticky top-0 z-50 glass-card border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <ShoppingBag className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-primary">Mahali.ma</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Marketplace</Link>
            <Link to="/shops" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Boutiques</Link>
            <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">Vendre</Link>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/cart" className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const ProductCard = ({ product, onAddToCart }: { product: Product; onAddToCart: (p: Product) => void; key?: React.Key }) => {
  const shop = MOCK_SHOPS.find(s => s.id === product.shopId);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-square overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 right-3">
          <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors">
            <Star className="w-4 h-4 text-accent" />
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center space-x-2 mb-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{product.category}</span>
          <span className="text-slate-300">•</span>
          <Link to={`/shop/${shop?.id}`} className="text-[10px] font-bold uppercase tracking-wider text-accent hover:underline">{shop?.name}</Link>
        </div>
        <h3 className="font-semibold text-slate-900 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-primary">{product.price} MAD</span>
          <button 
            onClick={() => onAddToCart(product)}
            className="p-2 bg-primary text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Pages ---

const Home = ({ onAddToCart }: { onAddToCart: (p: Product) => void }) => {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
              Marketplace Marocaine
            </span>
            <h1 className="text-6xl font-black text-primary leading-tight mb-6">
              Le meilleur du <br />
              <span className="text-accent italic">Maroc</span> à votre porte.
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-lg">
              Découvrez des milliers de produits authentiques provenant de boutiques locales sélectionnées pour leur qualité.
            </p>
            <div className="flex space-x-4">
              <button className="px-8 py-4 bg-primary text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all">
                Explorer les boutiques
              </button>
              <button className="px-8 py-4 bg-white border border-slate-200 text-primary font-bold rounded-xl hover:bg-slate-50 transition-all">
                Devenir vendeur
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Artisanat', 'Électronique', 'Mode', 'Maison'].map((cat, i) => (
            <motion.div 
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between hover:border-accent cursor-pointer transition-colors group"
            >
              <span className="font-bold text-slate-800">{cat}</span>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-accent group-hover:translate-x-1 transition-all" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Produits Vedettes</h2>
            <p className="text-slate-500">Les meilleures ventes de la semaine</p>
          </div>
          <button className="text-sm font-bold text-accent hover:underline flex items-center">
            Voir tout <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </section>

      {/* Featured Shops */}
      <section className="bg-slate-900 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Boutiques à la Une</h2>
            <p className="text-slate-400">Découvrez les créateurs derrière les produits</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MOCK_SHOPS.map(shop => (
              <Link to={`/shop/${shop.id}`} key={shop.id} className="group relative h-64 rounded-3xl overflow-hidden">
                <img 
                  src={shop.banner} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-2xl border-2 border-white overflow-hidden bg-white">
                    <img src={shop.logo} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{shop.name}</h3>
                    <p className="text-slate-300 text-sm line-clamp-1">{shop.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ShopDetail = ({ onAddToCart }: { onAddToCart: (p: Product) => void }) => {
  // In a real app, we'd use useParams() to fetch the shop
  const shop = MOCK_SHOPS[0];
  const products = MOCK_PRODUCTS.filter(p => p.shopId === shop.id);

  return (
    <div className="min-h-screen pb-20">
      <div className="h-80 relative">
        <img src={shop.banner} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 md:left-20 md:translate-x-0">
          <div className="w-32 h-32 rounded-3xl border-4 border-white shadow-xl overflow-hidden bg-white">
            <img src={shop.logo} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-primary mb-2">{shop.name}</h1>
            <p className="text-slate-500 max-w-2xl">{shop.description}</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-6 py-3 bg-primary text-white font-bold rounded-xl">S'abonner</button>
            <button className="px-6 py-3 bg-white border border-slate-200 text-primary font-bold rounded-xl">Contact</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </div>
  );
};

const SellerDashboard = () => {
  const [products, setProducts] = useState(MOCK_PRODUCTS.filter(p => p.shopId === "shop-1"));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">Tableau de Bord Vendeur</h1>
          <p className="text-slate-500">Gérez votre boutique et vos produits</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-accent text-white font-bold rounded-xl hover:bg-orange-500 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Ajouter un Produit</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h2 className="font-bold text-lg">Mes Produits</h2>
              <span className="text-sm text-slate-400">{products.length} produits actifs</span>
            </div>
            <div className="divide-y divide-slate-50">
              {products.map(product => (
                <div key={product.id} className="p-6 flex items-center space-x-4">
                  <img src={product.image} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{product.name}</h3>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">{product.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{product.price} MAD</p>
                    <div className="flex space-x-2 mt-1">
                      <button className="text-xs font-bold text-slate-400 hover:text-primary">Modifier</button>
                      <button className="text-xs font-bold text-red-400 hover:text-red-600">Supprimer</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-primary rounded-2xl p-6 text-white">
            <h3 className="text-sm font-bold uppercase tracking-widest opacity-60 mb-4">Ventes Totales</h3>
            <p className="text-4xl font-black mb-2">12,450 MAD</p>
            <p className="text-xs text-green-400 font-bold">+12% par rapport au mois dernier</p>
          </div>
          
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
            <h3 className="font-bold mb-4">Statistiques</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Vues de la boutique</span>
                <span className="font-bold">1,240</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Commandes</span>
                <span className="font-bold">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Taux de conversion</span>
                <span className="font-bold text-accent">2.4%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Cart = ({ items, onRemove, onUpdateQuantity }: { 
  items: CartItem[]; 
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, q: number) => void;
}) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-primary mb-12">Votre Panier</h1>
      
      {items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
          <ShoppingBag className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <p className="text-slate-500 mb-8">Votre panier est vide.</p>
          <Link to="/" className="px-8 py-4 bg-primary text-white font-bold rounded-xl">Continuer vos achats</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {items.map(item => (
              <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center space-x-6">
                <img src={item.image} className="w-24 h-24 rounded-xl object-cover" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">{item.price} MAD</p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-slate-200 rounded-lg">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="px-3 py-1 hover:bg-slate-50"
                      >-</button>
                      <span className="px-4 font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-slate-50"
                      >+</button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-primary">{item.price * item.quantity} MAD</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-xl font-bold mb-6">Récapitulatif</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-slate-500">
                  <span>Sous-total</span>
                  <span>{total} MAD</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Livraison</span>
                  <span className="text-green-500 font-bold">Gratuit</span>
                </div>
                <div className="pt-4 border-t border-slate-100 flex justify-between text-xl font-bold text-primary">
                  <span>Total</span>
                  <span>{total} MAD</span>
                </div>
              </div>
              <button className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-orange-500 transition-colors shadow-lg shadow-accent/20">
                Passer à la caisse
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans">
        <Navbar cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} />
        
        <main>
          <Routes>
            <Route path="/" element={<Home onAddToCart={addToCart} />} />
            <Route path="/shop/:id" element={<ShopDetail onAddToCart={addToCart} />} />
            <Route path="/dashboard" element={<SellerDashboard />} />
            <Route path="/cart" element={<Cart items={cart} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />} />
            <Route path="/shops" element={<div className="p-20 text-center">Liste des boutiques (Bientôt disponible)</div>} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-slate-200 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-2">
                <div className="flex items-center space-x-2 mb-6">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <ShoppingBag className="text-white w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold tracking-tight text-primary">Mahali.ma</span>
                </div>
                <p className="text-slate-500 max-w-sm">
                  La marketplace de confiance pour les entreprises marocaines. Connectez-vous à des milliers de clients locaux.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-6">Plateforme</h4>
                <ul className="space-y-4 text-sm text-slate-500">
                  <li><Link to="/">Marketplace</Link></li>
                  <li><Link to="/shops">Boutiques</Link></li>
                  <li><Link to="/dashboard">Vendre</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-6">Support</h4>
                <ul className="space-y-4 text-sm text-slate-500">
                  <li>Centre d'aide</li>
                  <li>Contact</li>
                  <li>Confidentialité</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
              © 2026 Mahali.ma. Tous droits réservés.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
