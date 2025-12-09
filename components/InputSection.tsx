
import React, { useState, useRef, useEffect } from 'react';
import { ProductInput } from '../types';
import { Button } from './Button';
import { Camera, Upload, Sparkles, X, Plus } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface InputSectionProps {
  onSubmit: (data: ProductInput) => void;
  isLoading: boolean;
  initialValues?: ProductInput;
}

export const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isLoading, initialValues }) => {
  const { t } = useLanguage();
  const [productName, setProductName] = useState(initialValues?.productName || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [targetAudience, setTargetAudience] = useState(initialValues?.targetAudience || '');
  const [images, setImages] = useState<string[]>(initialValues?.images || []);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newImages: string[] = [];
      const promises = Array.from(files).map(file => {
        return new Promise<void>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (reader.result) {
              newImages.push(reader.result as string);
            }
            resolve();
          };
          reader.readAsDataURL(file as Blob);
        });
      });

      Promise.all(promises).then(() => {
        setImages(prev => [...prev, ...newImages]);
      });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      productName,
      description,
      targetAudience,
      images,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-skin-200 p-8 h-full flex flex-col animate-fade-in">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-serif text-skin-900 mb-2">{t.inputTitle}</h2>
        <p className="text-skin-600 text-sm">{t.inputDesc}</p>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-6">
        {/* Image Upload Area */}
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-skin-800">{t.uploadTitle}</label>
          
          {/* Grid for existing images */}
          {images.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mb-2">
              {images.map((img, idx) => (
                <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-skin-200 group">
                  <img src={img} alt={`Product ${idx}`} className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 bg-black/50 hover:bg-red-500 text-white rounded-full p-1 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square rounded-lg border-2 border-dashed border-skin-300 flex items-center justify-center cursor-pointer hover:bg-skin-50 hover:border-skin-600 transition-colors"
              >
                <Plus size={24} className="text-skin-400" />
              </div>
            </div>
          )}

          {/* Main Upload Dropzone */}
          {images.length === 0 && (
            <div 
              className="relative group cursor-pointer border-2 border-dashed border-skin-300 rounded-xl p-8 flex flex-col items-center justify-center transition-colors hover:border-skin-600 bg-skin-50 hover:bg-skin-100 min-h-[160px]"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-skin-200 rounded-full flex items-center justify-center mx-auto text-skin-800">
                  <Camera size={24} />
                </div>
                <p className="font-medium text-skin-800">{t.uploadTitle}</p>
                <p className="text-xs text-skin-600">{t.uploadDesc}</p>
              </div>
            </div>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            multiple
            className="hidden" 
          />
        </div>

        {/* Text Inputs */}
        <div className="space-y-4 flex-1">
          <div>
            <label className="block text-sm font-semibold text-skin-800 mb-1">{t.productName}</label>
            <input
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder={t.productNamePlaceholder}
              className="w-full px-4 py-3 rounded-lg bg-skin-50 border border-skin-200 focus:border-skin-600 focus:ring-1 focus:ring-skin-600 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-skin-800 mb-1">{t.description}</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t.descriptionPlaceholder}
              className="w-full px-4 py-3 rounded-lg bg-skin-50 border border-skin-200 focus:border-skin-600 focus:ring-1 focus:ring-skin-600 outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-skin-800 mb-1">{t.targetAudience}</label>
            <input
              type="text"
              required
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder={t.targetAudiencePlaceholder}
              className="w-full px-4 py-3 rounded-lg bg-skin-50 border border-skin-200 focus:border-skin-600 focus:ring-1 focus:ring-skin-600 outline-none transition-all"
            />
          </div>
        </div>

        <Button type="submit" isLoading={isLoading} className="w-full mt-4 group">
          <Sparkles size={18} className="mr-2 group-hover:text-yellow-200 transition-colors" />
          {t.generateBtn}
        </Button>
      </form>
    </div>
  );
};
