/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { getCategories } from '../../lib/api';
import type { Category } from '../../types';
import { ArrowLeft, X, Loader2, UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  
  const [product, setProduct] = useState({
    name: '',
    price: '',
    retail_price: '',
    pieces: '100',
    grade: 'A',
    category_id: '',
    description: '',
    featured: false,
    in_stock: true,
  });
  const [imageUrls, setImageUrls] = useState<string[]>([]);

  useEffect(() => {
    const setup = async () => {
      if (!id) return;
      const cats = await getCategories();
      setCategories(cats);

      setLoading(true);
      const { data, error } = await supabase.from('products').select('*').eq('id', id).single();

      if (error || !data) {
        alert('Product not found');
        navigate('/admin/products');
      } else {
        setProduct({
          name: data.name,
          price: data.price.toString(),
          retail_price: (data.retail_price || 0).toString(),
          pieces: data.pieces.toString(),
          grade: data.grade,
          category_id: data.category_id || '',
          description: data.description || '',
          featured: data.featured,
          in_stock: data.in_stock,
        });
        setImageUrls(data.images || []);
      }
      setLoading(false);
    };
    setup();
  }, [id, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setProduct({ ...product, [name]: val });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const preset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    const uploadPromises = Array.from(files).map(async (file) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', preset);
      try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: 'POST', body: formData });
        const data = await res.json();
        return data.secure_url || null;
      } catch (err) { return null; }
    });

    const results = await Promise.all(uploadPromises);
    const validUrls = results.filter((url): url is string => url !== null);
    setImageUrls(prev => [...prev, ...validUrls]);
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (index: number) => setImageUrls(prev => prev.filter((_, i) => i !== index));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    const { error } = await supabase
      .from('products')
      .update({
        name: product.name,
        price: Number(product.price),
        retail_price: Number(product.retail_price) || 0,
        pieces: Number(product.pieces),
        grade: product.grade,
        category_id: product.category_id || null,
        description: product.description,
        featured: product.featured,
        in_stock: product.in_stock,
        images: imageUrls,
      })
      .eq('id', id);

    setSaving(false);
    if (error) alert('Error: ' + error.message);
    else navigate('/admin/products');
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-gold" /></div>;

  return (
    <div className="pb-28 md:pb-8">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/admin/products" className="text-text-secondary hover:text-gold"><ArrowLeft size={24} /></Link>
        <h1 className="font-heading text-xl font-bold text-text-primary">Edit Bale</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5 space-y-4">
          <div>
            <label className="block text-text-secondary text-xs mb-1">Product Name *</label>
            <input type="text" name="name" value={product.name} onChange={handleChange} required className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-3 text-text-primary text-sm" />
          </div>

          <div>
            <label className="block text-text-secondary text-xs mb-1">Category</label>
            <select name="category_id" value={product.category_id} onChange={handleChange} className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-3 text-text-primary text-sm">
              <option value="">Select Category</option>
              {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-text-secondary text-xs mb-1">Bale Price *</label>
              <input type="number" name="price" value={product.price} onChange={handleChange} required className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-3 text-text-primary text-sm" />
            </div>
            <div>
              <label className="block text-text-secondary text-xs mb-1">Retail Price (Each)</label>
              <input type="number" name="retail_price" value={product.retail_price} onChange={handleChange} className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-3 text-text-primary text-sm" />
            </div>
            <div>
              <label className="block text-text-secondary text-xs mb-1">Pieces</label>
              <input type="number" name="pieces" value={product.pieces} onChange={handleChange} className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-3 text-text-primary text-sm" />
            </div>
            <div>
              <label className="block text-text-secondary text-xs mb-1">Grade</label>
              <select name="grade" value={product.grade} onChange={handleChange} className="w-full bg-bg-primary border border-border-subtle rounded-lg px-3 py-3 text-text-primary text-sm">
                <option value="A">Grade A</option>
                <option value="B">Grade B</option>
                <option value="C">Grade C</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-text-secondary text-xs mb-1">Description</label>
            <textarea name="description" value={product.description} onChange={handleChange} rows={3} className="w-full bg-bg-primary border border-border-subtle rounded-lg px-4 py-3 text-text-primary text-sm resize-none" />
          </div>
        </div>

        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5 space-y-4">
          <h3 className="font-semibold text-text-primary text-sm">Images</h3>
          <div className="border-2 border-dashed border-border-subtle rounded-xl p-8 text-center hover:border-gold cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <input type="file" ref={fileInputRef} multiple accept="image/*" onChange={handleFileChange} className="hidden" />
            {uploading ? <Loader2 className="w-6 h-6 mx-auto text-gold animate-spin" /> : <UploadCloud className="w-6 h-6 mx-auto text-text-secondary" />}
            <p className="text-text-secondary text-xs mt-1">Add more photos</p>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {imageUrls.map((url, i) => (
              <div key={i} className="relative aspect-square group">
                <img src={url} className="w-full h-full object-cover rounded" />
                <button type="button" onClick={() => removeImage(i)} className="absolute top-1 right-1 bg-red-500 rounded-full p-1 text-white opacity-80"><X size={10} /></button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-bg-surface border border-border-subtle rounded-xl p-5 flex gap-6">
          <label className="flex items-center gap-2"><input type="checkbox" name="featured" checked={product.featured} onChange={handleChange} className="w-4 h-4 text-gold rounded" /><span className="text-xs text-text-secondary">Featured</span></label>
          <label className="flex items-center gap-2"><input type="checkbox" name="in_stock" checked={product.in_stock} onChange={handleChange} className="w-4 h-4 text-gold rounded" /><span className="text-xs text-text-secondary">Published</span></label>
        </div>
      </form>

      <div className="fixed bottom-16 left-0 right-0 md:left-64 p-4 bg-bg-primary/95 border-t border-border-subtle z-40 flex gap-3">
        <button type="button" onClick={() => navigate('/admin/products')} className="flex-1 py-3 rounded-xl bg-bg-surface text-text-secondary border border-border-subtle text-sm">Cancel</button>
        <button onClick={handleSubmit} disabled={saving || uploading} className="flex-1 btn-gold py-3 text-sm disabled:opacity-50">{saving ? 'Updating...' : 'Update'}</button>
      </div>
    </div>
  );
};

export default EditProduct;