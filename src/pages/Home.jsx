import React, { useState } from 'react';
import { ArrowRight, PlusCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Home = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    price: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    // Name Validation
    if (!formData.name) {
      newErrors.name = "Name is required.";
    } else if (formData.name.length > 50) {
      newErrors.name = "Name should not exceed 50 characters.";
    }

    // Quantity Validation
    // Must be integer, not string/decimal.
    if (!formData.quantity) {
      newErrors.quantity = "Quantity is required.";
    } else if (!Number.isInteger(Number(formData.quantity))) {
      newErrors.quantity = "Quantity must be a whole integer, not a decimal.";
    } else if (Number(formData.quantity) <= 0) {
      newErrors.quantity = "Quantity must be greater than 0.";
    }

    // Price Validation
    // Must be int or decimal, but not string.
    if (!formData.price) {
      newErrors.price = "Price is required.";
    } else if (isNaN(Number(formData.price)) || formData.price.trim() === '') {
      newErrors.price = "Price must be a valid number (integer or decimal).";
    }

    // Description Validation
    if (!formData.description) {
      newErrors.description = "Description is required.";
    } else if (formData.description.length > 500) {
      newErrors.description = "Description should not exceed 500 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'quantity' && value.includes('.')) {
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error upon typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    // Fetch existing logic
    const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');
    
    const newProduct = {
      id: Date.now(),
      name: formData.name,
      quantity: Number(formData.quantity),
      price: Number(formData.price),
      description: formData.description
    };

    // Store mapped
    localStorage.setItem('products', JSON.stringify([newProduct, ...existingProducts]));
    
    setFormData({ name: '', quantity: '', price: '', description: '' });
    
    // Redirect to Products page to see details
    navigate('/products');
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 w-full animate-fade-in">
      <div className="glass-panel flex-1 rounded-3xl overflow-hidden relative min-h-[400px] flex items-center p-8 lg:p-12 bg-gradient-to-br from-amber-100/50 to-sky-200/50 dark:from-slate-800/80 dark:to-sky-900/40">
        <div className="relative z-10 w-full max-w-xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-700 dark:text-amber-400 font-bold text-sm tracking-wide mb-6 uppercase">
            Your Seaside Tech Hub
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-[1.2] mb-6">
            Stay Charged on the <span className="text-sky-600 dark:text-sky-400">Beach Check-in</span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
            Get essential power banks, durable charging cables, and travel tech accessories perfectly suited for the seaside layout!
          </p>
          <button 
            className="flex items-center gap-2 bg-amber-500 text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-amber-500/30 hover:bg-amber-600 transition-all hover:-translate-y-1 active:translate-y-0"
            onClick={() => navigate('/products')}
          >
            View All Accessories <ArrowRight size={20} />
          </button>
        </div>
      </div>
      
      <div className="glass-panel w-full lg:max-w-lg p-8 rounded-3xl shadow-sm">
        <div className="flex items-center gap-3 mb-8 pb-5 border-b border-slate-200 dark:border-slate-700/50">
          <PlusCircle className="text-amber-500 w-8 h-8" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Add Seaside Accessory</h2>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">Product Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700/80 focus:border-transparent focus:ring-amber-500'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400`}
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Smart Watch (Max 50 chars)"
              maxLength={51} 
            />
            {errors.name && <p className="text-sm text-red-500 mt-2 flex items-center gap-1.5 font-medium"><AlertCircle size={16}/> {errors.name}</p>}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="flex-1">
              <label htmlFor="quantity" className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">Quantity</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${errors.quantity ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700/80 focus:border-transparent focus:ring-amber-500'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400`}
                value={formData.quantity}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (['.', 'e', 'E', '-', '+'].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                placeholder="e.g. 10"
                step="1"
              />
              {errors.quantity && <p className="text-sm text-red-500 mt-2 flex items-center gap-1.5 font-medium"><AlertCircle size={16}/> {errors.quantity}</p>}
            </div>

            <div className="flex-1">
              <label htmlFor="price" className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">Price ($)</label>
              <input
                type="number"
                id="price"
                name="price"
                className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${errors.price ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700/80 focus:border-transparent focus:ring-amber-500'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400`}
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 99.99"
                step="any"
              />
              {errors.price && <p className="text-sm text-red-500 mt-2 flex items-center gap-1.5 font-medium"><AlertCircle size={16}/> {errors.price}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block mb-2 font-semibold text-slate-700 dark:text-slate-300">Description</label>
            <textarea
              id="description"
              name="description"
              className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border ${errors.description ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700/80 focus:border-transparent focus:ring-amber-500'} text-slate-800 dark:text-white focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 resize-y min-h-[120px]`}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the product... (Max 500 chars)"
              maxLength={501}
            ></textarea>
            {errors.description && <p className="text-sm text-red-500 mt-2 flex items-center gap-1.5 font-medium"><AlertCircle size={16}/> {errors.description}</p>}
          </div>

          <button type="submit" className="w-full flex items-center justify-center gap-2 bg-amber-500 text-white font-semibold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-amber-500/30 hover:bg-amber-600 transition-all hover:-translate-y-1 active:translate-y-0 mt-4">
            Save & View in Products
          </button>
        </form>
      </div>
    </div>
  );
};

export default Home;
