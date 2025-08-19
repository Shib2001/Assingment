import { fetchProductById } from '@/data/products';
import { notFound } from 'next/navigation';
import ProductDetailsLoader from './ProductDetailsLoader';

export default async function ProductPage({ params }) {
  const { id } = params;
  return (
    <div className="p-8 bg-white rounded-lg shadow-xl">
      <ProductDetailsLoader id={id} />
    </div>
  );
}
