import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Product } from '../../types';
import { 
  Plus, Edit, Trash2, Sparkles, Image as ImageIcon, Search, CheckCircle2 
} from 'lucide-react';

export const SellerProductManager: React.FC = () => {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    currentUser, 
    sellers, 
    categories, 
    brands, 
    websiteSettings,
    generateAIProductDetails 
  } = useApp();

  const seller = sellers.find((s) => s.id === currentUser.sellerId || s.id === 'seller-1') || sellers[0];
  const sellerProducts = products.filter((p) => p.sellerId === seller?.id);

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form States
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Electronics & Tech');
  const [brand, setBrand] = useState(brands[0]?.name || 'AuraTech');
  const [price, setPrice] = useState('49.99');
  const [comparePrice, setComparePrice] = useState('');
  const [stock, setStock] = useState('50');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800');
  const [description, setDescription] = useState('');
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const handleOpenAdd = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setPrice('49.99');
    setComparePrice('');
    setStock('50');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingId(product.id);
    setTitle(product.title);
    setCategory(product.category);
    setBrand(product.brand);
    setPrice(product.price.toString());
    setComparePrice(product.compareAtPrice ? product.compareAtPrice.toString() : '');
    setStock(product.stock.toString());
    setImageUrl(product.images[0] || '');
    setDescription(product.description);
    setIsModalOpen(true);
  };

  const handleGenerateAI = async () => {
    if (!title.trim()) return;
    setIsGeneratingAI(true);
    const result = await generateAIProductDetails(title, category);
    setDescription(result.description);
    if (!price || price === '0') setPrice(result.suggestedPrice.toString());
    setIsGeneratingAI(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingId) {
      updateProduct(editingId, {
        title,
        category,
        brand,
        price: parseFloat(price) || 0,
        compareAtPrice: comparePrice ? parseFloat(comparePrice) : undefined,
        stock: parseInt(stock, 10) || 0,
        images: [imageUrl],
        description
      });
    } else {
      addProduct({
        title,
        slug: title.toLowerCase().replace(/[^a-z0-0]/g, '-'),
        description,
        price: parseFloat(price) || 0,
        compareAtPrice: comparePrice ? parseFloat(comparePrice) : undefined,
        images: [imageUrl],
        category,
        brand,
        sellerId: seller.id,
        sellerName: seller.storeName,
        stock: parseInt(stock, 10) || 0,
        isApproved: true,
        tags: [category.toLowerCase(), 'new']
      });
    }

    setIsModalOpen(false);
  };

  const filtered = sellerProducts.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div id="seller-product-manager" className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Stock & Product Catalog</h2>
          <p className="text-xs text-slate-500">Manage store items, pricing, and available inventory</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs px-5 py-3 rounded-2xl transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-amber-400" /> Create New Product
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          placeholder="Filter seller inventory..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-10 pr-4 text-xs outline-none focus:border-slate-900"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
      </div>

      {/* Table List */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Approval</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img src={prod.images[0]} alt={prod.title} className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 block line-clamp-1">{prod.title}</span>
                      <span className="text-[10px] text-slate-500">{prod.brand}</span>
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-slate-700">{prod.category}</td>
                  <td className="p-4 font-black text-slate-900">{websiteSettings.currencySymbol}{prod.price.toFixed(2)}</td>
                  <td className="p-4 font-bold">
                    <span className={`px-2 py-1 rounded-md text-[10px] ${prod.stock > 10 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                      {prod.stock} units
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${prod.isApproved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                      {prod.isApproved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenEdit(prod)} className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 rounded-xl">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteProduct(prod.id)} className="p-2 text-rose-500 hover:text-rose-700 bg-rose-50 rounded-xl">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-black text-slate-900 mb-4">
              {editingId ? 'Edit Product' : 'Add New Marketplace Product'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Wireless Ergonomic Gaming Mouse"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Brand</label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Selling Price ({websiteSettings.currencySymbol})</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Original / Compare Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={comparePrice}
                    onChange={(e) => setComparePrice(e.target.value)}
                    placeholder="e.g. 79.99"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Main Image URL</label>
                <input
                  type="text"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700">Product Description</label>
                  <button
                    type="button"
                    onClick={handleGenerateAI}
                    disabled={isGeneratingAI}
                    className="text-[11px] font-extrabold text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1 rounded-lg flex items-center gap-1 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {isGeneratingAI ? 'Writing with AI...' : 'Generate AI Copy'}
                  </button>
                </div>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 outline-none focus:border-slate-900"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3.5 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
