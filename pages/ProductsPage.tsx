import React from 'react';
import { Link } from 'react-router-dom';
import DataSphere from '../components/DataSphere';
import { Product } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useEditMode } from '../contexts/EditModeContext';
import Editable from '../components/Editable';
import { AddIcon, DeleteIcon, getIcon } from '../components/icons';
import { motion } from 'framer-motion';
import { useData } from '../contexts/DataContext';

const ProductsPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { isEditMode } = useEditMode();
  const { siteData, updateData } = useData();
  const products = siteData.products || [];

  if (products.length === 0 && !isEditMode) {
    return (
        <div className="container mx-auto px-6 py-20 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-textPrimary dark:text-dark_textPrimary">No Products Available</h1>
            <p className="mt-4 text-lg text-textSecondary dark:text-dark_textSecondary max-w-3xl mx-auto">
                Please check back later for our innovative solutions.
            </p>
        </div>
    );
  }

  const handleProductChange = (index: number, field: keyof Product, value: any) => {
    const newProducts = [...products];
    (newProducts[index] as any)[field] = value;
    updateData('products', newProducts);
  };
  
  const handleAddProduct = () => {
    const newProduct: Product = {
      id: Date.now(),
      name: "New Product",
      category: "Productivity",
      icon: "ProductivityIcon",
      tagline: "A brilliant new solution for your business.",
      description: "Describe the new product here.",
      features: [{ name: "New Feature", description: "Describe the feature." }],
      priceTiers: [],
      url: "#",
    };
    updateData('products', [...products, newProduct]);
  };

  const handleRemoveProduct = (index: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
        const newProducts = products.filter((_: any, i: number) => i !== index);
        updateData('products', newProducts);
    }
  }

  const ProductCard: React.FC<{product: Product, pIndex: number}> = ({ product, pIndex }) => (
    <section id={product.name.toLowerCase().replace(/\s+/g, '-')} className="bg-surface/50 dark:bg-dark_surface/50 border border-border dark:border-dark_border p-8 md:p-12 rounded-2xl shadow-xl animate-fadeIn scroll-mt-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <Editable name="Product Details">
            <div className="flex items-center gap-4 mb-4">
              {getIcon(product.icon, {className: "w-12 h-12 text-primary"})}
              {isEditMode ? 
                <input value={product.name} onChange={(e) => handleProductChange(pIndex, 'name', e.target.value)} className="text-4xl font-bold bg-transparent border-b-2 border-primary/50 w-full text-textPrimary dark:text-dark_textPrimary" />
                : <h2 className="text-4xl font-bold text-textPrimary dark:text-dark_textPrimary">{product.name}</h2>
              }
            </div>
            {isEditMode ?
              <textarea value={product.tagline} onChange={(e) => handleProductChange(pIndex, 'tagline', e.target.value)} className="text-lg font-semibold text-primary dark:text-green-400 mb-4 bg-transparent border-b-2 border-primary/50 w-full" rows={2}/>
              : <p className="text-lg font-semibold text-primary dark:text-green-400 mb-4">{product.tagline}</p>
            }
              {isEditMode ?
              <textarea value={product.description} onChange={(e) => handleProductChange(pIndex, 'description', e.target.value)} className="text-textSecondary dark:text-dark_textPrimary leading-relaxed bg-transparent border-b-2 border-primary/50 w-full" rows={4}/>
              : <p className="text-textSecondary dark:text-dark_textSecondary leading-relaxed">{product.description}</p>
            }
            {isEditMode && (
                <div className="mt-4">
                    <label className="block text-sm font-semibold text-textSecondary dark:text-dark_textSecondary mb-1">Product URL</label>
                    <input type="url" value={product.url} onChange={(e) => handleProductChange(pIndex, 'url', e.target.value)} className="text-textSecondary dark:text-dark_textPrimary leading-relaxed bg-transparent border-b-2 border-primary/50 w-full" />
                </div>
            )}
          </Editable>
          <div className="mt-8 flex justify-center items-center h-64">
            <DataSphere />
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-textPrimary dark:text-dark_textPrimary mb-6">Key Features & Benefits</h3>
          <ul className="space-y-6">
            {product.features.map((feature, fIndex) => (
              <li key={fIndex} className="flex gap-4 group">
                <div className="flex-shrink-0 w-6 h-6 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">✓</div>
                <Editable name={`Feature ${fIndex + 1}`}>
                    {isEditMode ? 
                      <div className="w-full">
                        <input value={feature.name} onChange={(e) => {
                          const newFeatures = [...product.features];
                          newFeatures[fIndex].name = e.target.value;
                          handleProductChange(pIndex, 'features', newFeatures);
                        }} className="font-semibold bg-transparent border-b border-primary/50 w-full text-textPrimary dark:text-dark_textPrimary"/>
                        <textarea value={feature.description} onChange={(e) => {
                            const newFeatures = [...product.features];
                            newFeatures[fIndex].description = e.target.value;
                            handleProductChange(pIndex, 'features', newFeatures);
                        }} className="text-sm bg-transparent border-b border-primary/50 w-full text-textPrimary dark:text-dark_textPrimary" rows={2}/>
                      </div>
                      : <div>
                          <h4 className="font-semibold text-textPrimary dark:text-dark_textPrimary">{feature.name}</h4>
                          <p className="text-textSecondary dark:text-dark_textSecondary text-sm">{feature.description}</p>
                        </div>
                    }
                </Editable>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );

  return (
    <div className="bg-transparent">
      <div className="container mx-auto px-6 py-20">
        <div className="space-y-24">
            {products.map((product: Product, pIndex: number) => (
            <div key={product.id} className="relative transition-all duration-300 group hover:!border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:[transform:perspective(1000px)_rotateX(2deg)_rotateY(-2deg)_scale(1.05)]">
              {isEditMode && (
                  <button
                      onClick={() => handleRemoveProduct(pIndex)}
                      className="absolute -top-4 -right-4 z-10 w-10 h-10 bg-red-500/80 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-300"
                      aria-label={`Delete ${product.name}`}
                  >
                      <DeleteIcon className="w-5 h-5" />
                  </button>
              )}
              {isEditMode ? (
                <ProductCard product={product} pIndex={pIndex} />
              ) : (
                <Link to={product.url} className="block">
                  <ProductCard product={product} pIndex={pIndex} />
                </Link>
              )}
            </div>
            ))}
        </div>
         {isAuthenticated && isEditMode && (
          <div className="flex justify-center mt-12">
            <motion.button
                onClick={handleAddProduct}
                className="flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <AddIcon className="w-6 h-6" /> Add Product
            </motion.button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;