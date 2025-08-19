'use client';

import { useState, useContext, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import ProductDetails from '@/components/ProductDetails';
import RecentlyViewed from '@/components/RecentlyViewed';
import { CartContext } from '@/context/CartContext';

export default function ProductDetailsWrapper({ product }) {
  const { addToCart } = useContext(CartContext);
  const router = useRouter();

  
  const [selectedColor, setSelectedColor] = useState(
    product.variants[0]?.color || '',
  );
  const [selectedSize, setSelectedSize] = useState('');

  
  const availableSizesForColor = useMemo(() => {
    const variantForColor =
      product.variants.find((v) => v.color === selectedColor) ||
      product.variants[0];
    return variantForColor?.sizes || [];
  }, [product.variants, selectedColor]);

  
  useEffect(() => {
    setSelectedSize('');
  }, [selectedColor]);

  // Persist this product as recently viewed (keep last three unique)
  useEffect(() => {
    try {
      const stored = localStorage.getItem('recentlyViewed');
      const list = stored ? JSON.parse(stored) : [];
      const filtered = list.filter((p) => p.id !== product.id);
      const updated = [
        {
          id: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
        },
        ...filtered,
      ].slice(0, 3);
      localStorage.setItem('recentlyViewed', JSON.stringify(updated));
    } catch (_) {
      // ignore storage errors
    }
  }, [product.id, product.name, product.price, product.imageUrl]);

  
  const handleAddToCart = () => {
    if (!selectedColor) {
      alert('Please select a color.');
      return;
    }
    if (!selectedSize) {
      alert('Please select a size.');
      return;
    }
    addToCart(product, selectedColor, selectedSize);
    router.push('/cart');
  };

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizesForColor}
      />
      <RecentlyViewed key={product.id} />
    </>
  );
}
