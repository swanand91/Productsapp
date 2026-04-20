import React, { useState } from 'react';
import { ShoppingCart, Edit, Trash2, Save, X } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
  });

  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    price: '',
    description: '',
    quantity: ''
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updatedProducts = products.filter(product => product.id !== id);
      setProducts(updatedProducts);
      localStorage.setItem('products', JSON.stringify(updatedProducts));
    }
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setEditFormData({
      name: product.name,
      price: product.price,
      description: product.description,
      quantity: product.quantity
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditFormData({ name: '', price: '', description: '', quantity: '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: value
    });
  };

  const handleSaveEdit = (id) => {
    const updatedProducts = products.map((product) => {
      if (product.id === id) {
        return {
          ...product,
          name: editFormData.name,
          price: editFormData.price,
          description: editFormData.description,
          quantity: editFormData.quantity
        };
      }
      return product;
    });

    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    setEditingId(null);
  };

  return (
    <div className="w-full animate-fade-in py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">Inventory Catalog</h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">Explore all saved data entries from the local storage.</p>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4">
        <div className="flex items-center justify-center gap-3 mb-8 pb-4 border-b border-slate-200 dark:border-slate-700/50">
          <ShoppingCart className="text-amber-500 w-8 h-8" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Current Products ({products.length})</h2>
        </div>
        
        <div>
          {products.length === 0 ? (
            <div className="glass-panel text-center py-16 px-6">
              <p className="text-2xl font-semibold text-slate-500 dark:text-slate-400">No product added</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="glass-panel p-6 flex flex-col h-full hover:shadow-lg transition-transform hover:-translate-y-1 relative group">
                  {editingId === product.id ? (
                    <div className="flex flex-col h-full gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Product Name</label>
                        <input 
                          type="text" 
                          name="name" 
                          value={editFormData.name} 
                          onChange={handleEditChange}
                          className="w-full px-3 py-2 border rounded-lg bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-xl outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="Product Name"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Price ($)</label>
                        <input 
                          type="number" 
                          name="price" 
                          value={editFormData.price} 
                          onChange={handleEditChange}
                          className="w-full px-3 py-2 border rounded-lg bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white text-xl font-black text-amber-500 outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="Price"
                        />
                      </div>
                      <div className="flex flex-col gap-1 flex-1">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Description</label>
                        <textarea 
                          name="description" 
                          value={editFormData.description} 
                          onChange={handleEditChange}
                          className="w-full px-3 py-2 border rounded-lg bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white flex-1 resize-none outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="Description"
                          rows="3"
                        />
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-2">
                          <label className="text-sm font-semibold text-slate-600 dark:text-slate-300">Qty:</label>
                          <input 
                            type="number" 
                            name="quantity" 
                            value={editFormData.quantity} 
                            onChange={handleEditChange}
                            className="w-20 px-2 py-1 border rounded-lg bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:ring-2 focus:ring-amber-500"
                            placeholder="Qty"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => cancelEdit()} className="p-2 rounded-full cursor-pointer bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition-colors shadow-sm" aria-label="Cancel">
                            <X size={18} />
                          </button>
                          <button onClick={() => handleSaveEdit(product.id)} className="p-2 rounded-full cursor-pointer bg-green-100 hover:bg-green-200 dark:bg-green-900/40 dark:hover:bg-green-800/60 text-green-700 dark:text-green-400 transition-colors shadow-sm" aria-label="Save">
                            <Save size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <h3 className="text-xl font-bold text-slate-800 dark:text-white leading-tight">{product.name}</h3>
                        <div className="text-xl font-black text-amber-500 shrink-0">${Number(product.price || 0).toFixed(2)}</div>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300 mb-6 flex-1 break-words">{product.description}</p>
                      <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-700/50 flex justify-between items-center">
                         <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-sky-100 dark:bg-sky-900/40 text-sky-800 dark:text-sky-300 text-sm font-semibold">
                           Stock: {product.quantity}
                         </span>
                         <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => startEdit(product)} className="p-2 rounded-full cursor-pointer bg-slate-100 hover:bg-blue-100 dark:bg-slate-800 dark:hover:bg-blue-900 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors shadow-sm" aria-label="Edit" title="Edit">
                             <Edit size={16} />
                           </button>
                           <button onClick={() => handleDelete(product.id)} className="p-2 rounded-full cursor-pointer bg-slate-100 hover:bg-red-100 dark:bg-slate-800 dark:hover:bg-red-900 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors shadow-sm" aria-label="Delete" title="Delete">
                             <Trash2 size={16} />
                           </button>
                         </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
