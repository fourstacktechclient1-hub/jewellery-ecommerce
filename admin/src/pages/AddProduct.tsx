import { useState } from 'react';
import { 
  ArrowLeft, 
  UploadCloud, 
  Plus, 
  X, 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Heading1, 
  Heading2, 
  Sparkles,
  Check
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const AddProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  
  const [formData, setFormData] = useState({
    name: isEdit ? 'Kundan Necklace Set' : '',
    category: isEdit ? 'necklaces' : 'rings',
    price: isEdit ? '245.00' : '',
    discount: isEdit ? '10' : '',
    stock: isEdit ? '25' : '10',
    sku: isEdit ? 'AJ-10982' : `AJ-${Math.floor(10000 + Math.random() * 90000)}`,
  });

  const [description, setDescription] = useState(
    isEdit 
      ? 'Handcrafted 22K Gold Kundan Necklace adorned with uncut polki diamonds and pearls. Perfect for weddings and festive celebrations.' 
      : ''
  );
  
  const [previewImages, setPreviewImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1546193430-c2d207739ed7?w=300&q=80',
    'https://images.unsplash.com/photo-1605100804763-247f66126e28?w=300&q=80',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&q=80',
  ]);
  
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAddImageUrl = () => {
    if (imageUrlInput.trim()) {
      setPreviewImages([...previewImages, imageUrlInput.trim()]);
      setImageUrlInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    setPreviewImages(previewImages.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      navigate('/products');
    }, 800);
  };

  const insertFormatting = (prefix: string, suffix: string = '') => {
    setDescription(prev => prev ? `${prev}\n${prefix} ` : `${prefix} `);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-8rem)]">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/products')}
            className="mr-4 p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-full transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 font-serif">
              {isEdit ? 'Edit Product' : 'Add New Product'}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              {isEdit ? 'Update product details and inventory' : 'Create a new luxury jewellery item for your catalog'}
            </p>
          </div>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-lg text-sm font-medium animate-in fade-in">
            <Check className="w-4 h-4" /> Product saved successfully!
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Media & Images */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-gray-800">Product Images</h3>
              <span className="text-xs bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full font-medium">
                {previewImages.length} uploaded
              </span>
            </div>
            
            {/* Upload Area / Image URL Input */}
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-center bg-gray-50/50 hover:bg-amber-50/20 transition-colors mb-4">
              <UploadCloud className="w-10 h-10 text-amber-500 mb-2" />
              <p className="text-sm font-medium text-gray-700">Add Image URL or Upload</p>
              <p className="text-xs text-gray-400 mt-0.5 mb-3">Paste image link from Unsplash, Cloudinary, etc.</p>
              
              <div className="flex w-full gap-2">
                <input 
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="px-3 py-1.5 bg-amber-500 text-white text-xs font-semibold rounded-lg hover:bg-amber-600 cursor-pointer whitespace-nowrap"
                >
                  Add
                </button>
              </div>
            </div>
            
            {/* Image Preview Grid */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Image Gallery</h4>
              <div className="grid grid-cols-3 gap-3">
                {previewImages.map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-lg border border-gray-200 overflow-hidden group shadow-xs">
                    <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                    {idx === 0 && (
                      <span className="absolute bottom-1 left-1 bg-black/70 text-white text-[9px] px-1.5 py-0.5 rounded font-medium">
                        Cover
                      </span>
                    )}
                    <button 
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-sm"
                      title="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* SKU & Inventory Card */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h3 className="text-base font-semibold text-gray-800">Inventory & SKU</h3>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">SKU Number</label>
              <input 
                type="text"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm font-mono bg-gray-50 focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Stock Quantity <span className="text-red-500">*</span></label>
              <input 
                type="number" 
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="25"
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Right Column - Product Details & Form */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
            <h3 className="text-base font-semibold text-gray-800">General Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Royal Kundan Diamond Necklace" 
                  required
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-white cursor-pointer"
                >
                  <option value="rings">Rings</option>
                  <option value="necklaces">Necklaces</option>
                  <option value="earrings">Earrings</option>
                  <option value="bracelets">Bracelets / Bangles</option>
                  <option value="pendants">Pendants</option>
                  <option value="sets">Jewellery Sets</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Regular Price ($ USD) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">$</span>
                  <input 
                    type="number" 
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="245.00" 
                    required
                    className="w-full pl-8 pr-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 font-semibold text-gray-800"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Discount Percentage (%)
                </label>
                <div className="relative">
                  <input 
                    type="number" 
                    min="0"
                    max="90"
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                    placeholder="10" 
                    className="w-full pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">%</span>
                </div>
              </div>
            </div>

            {/* Rich Luxury Description Editor */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Product Description <span className="text-red-500">*</span>
                </label>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Rich details enhance conversion
                </span>
              </div>
              
              <div className="border border-gray-200 rounded-xl overflow-hidden shadow-xs">
                {/* Editor Toolbar */}
                <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex flex-wrap items-center gap-1.5">
                  <button 
                    type="button" 
                    onClick={() => insertFormatting('**', '**')}
                    className="p-1.5 hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors" 
                    title="Bold"
                  >
                    <Bold className="w-4 h-4" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => insertFormatting('*', '*')}
                    className="p-1.5 hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors" 
                    title="Italic"
                  >
                    <Italic className="w-4 h-4" />
                  </button>
                  <div className="w-[1px] h-4 bg-gray-300 mx-1"></div>
                  <button 
                    type="button" 
                    onClick={() => insertFormatting('• ')}
                    className="p-1.5 hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors" 
                    title="Bullet list"
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => insertFormatting('1. ')}
                    className="p-1.5 hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors" 
                    title="Numbered list"
                  >
                    <ListOrdered className="w-4 h-4" />
                  </button>
                  <div className="w-[1px] h-4 bg-gray-300 mx-1"></div>
                  <button 
                    type="button" 
                    onClick={() => insertFormatting('### ')}
                    className="p-1.5 hover:bg-white rounded text-gray-600 hover:text-gray-900 transition-colors" 
                    title="Heading"
                  >
                    <Heading1 className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Textarea */}
                <textarea 
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe metal purity (e.g. 22K Gold), diamond grade, craftsmanship, dimensions, and styling notes..."
                  required
                  className="w-full p-4 text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none font-sans"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-gray-100 flex items-center justify-end space-x-3">
              <button 
                type="button"
                onClick={() => navigate('/products')}
                className="px-6 py-2.5 border border-gray-200 text-gray-600 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-8 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-sm font-semibold transition-colors shadow-md shadow-amber-500/20 cursor-pointer"
              >
                {isEdit ? 'Update Product' : 'Save Product'}
              </button>
            </div>

          </div>
        </div>
      </form>
      
    </div>
  );
};

export default AddProduct;
