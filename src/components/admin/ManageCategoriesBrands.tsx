import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Tag, ShieldCheck } from 'lucide-react';

export const ManageCategoriesBrands: React.FC = () => {
  const { categories, brands, addCategory, addBrand } = useApp();

  const [catName, setCatName] = useState('');
  const [catImage, setCatImage] = useState('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600');

  const [brandName, setBrandName] = useState('');
  const [brandLogo, setBrandLogo] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150');

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    addCategory({
      name: catName,
      slug: catName.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      icon: 'Tag',
      image: catImage
    });
    setCatName('');
  };

  const handleAddBrand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName.trim()) return;
    addBrand({
      name: brandName,
      logo: brandLogo
    });
    setBrandName('');
  };

  return (
    <div id="admin-manage-categories-brands" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Manage Categories */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <h2 className="text-lg font-black text-slate-900">Marketplace Categories</h2>

          <form onSubmit={handleAddCategory} className="space-y-3 text-xs p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900">Add New Category</h3>
            <input
              type="text"
              required
              placeholder="Category Name (e.g. Home Office)"
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none"
            />
            <input
              type="text"
              required
              placeholder="Image Banner URL"
              value={catImage}
              onChange={(e) => setCatImage(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none"
            />
            <button type="submit" className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2">
              <Plus className="w-4 h-4 text-amber-400" /> Save Category
            </button>
          </form>

          <div className="space-y-2">
            {categories.map((cat) => (
              <div key={cat.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <img src={cat.image} alt={cat.name} className="w-10 h-10 rounded-lg object-cover" />
                  <span className="font-bold text-slate-900">{cat.name}</span>
                </div>
                <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-bold">
                  {cat.itemCount} Items
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Manage Brands */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-6 shadow-xs">
          <h2 className="text-lg font-black text-slate-900">Registered Brands</h2>

          <form onSubmit={handleAddBrand} className="space-y-3 text-xs p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <h3 className="font-bold text-slate-900">Add Brand Partner</h3>
            <input
              type="text"
              required
              placeholder="Brand Name (e.g. Nike, Sony)"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none"
            />
            <input
              type="text"
              required
              placeholder="Logo Image URL"
              value={brandLogo}
              onChange={(e) => setBrandLogo(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 outline-none"
            />
            <button type="submit" className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl flex items-center justify-center gap-2">
              <Plus className="w-4 h-4 text-amber-400" /> Register Brand
            </button>
          </form>

          <div className="grid grid-cols-2 gap-3">
            {brands.map((brand) => (
              <div key={brand.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3 text-xs">
                <img src={brand.logo} alt={brand.name} className="w-8 h-8 rounded-lg object-cover" />
                <span className="font-bold text-slate-900">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
