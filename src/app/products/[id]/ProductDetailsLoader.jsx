'use client';

import { useEffect, useState } from 'react';
import { fetchProductById } from '@/data/products';
import ProductDetailsWrapper from './ProductDetailsWrapper';

const CACHE_KEY = 'productCacheV1';
const FIVE_MINUTES_MS = 5 * 60 * 1000;

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}

function writeCache(cache) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (_) {
    // ignore storage errors
  }
}

export default function ProductDetailsLoader({ id }) {
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setStatus('loading');
      const cache = readCache();
      const cachedEntry = cache[id];
      const now = Date.now();

      if (cachedEntry && now - cachedEntry.timestamp < FIVE_MINUTES_MS) {
        setProduct(cachedEntry.data);
        setStatus('ready');
        return;
      }

      const data = await fetchProductById(id);
      if (cancelled) return;
      if (!data) {
        setStatus('error');
        return;
      }
      setProduct(data);
      setStatus('ready');
      cache[id] = { data, timestamp: now };
      writeCache(cache);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === 'loading') {
    return (
      <div className="p-8 bg-white rounded-lg shadow animate-pulse text-gray-500">
        Loading product...
      </div>
    );
  }

  if (status === 'error' || !product) {
    return (
      <div className="p-8 bg-white rounded-lg shadow text-red-600">
        Product not found.
      </div>
    );
  }

  return <ProductDetailsWrapper product={product} />;
}


