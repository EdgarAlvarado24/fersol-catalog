import { useState, useEffect } from 'react';
import { getProducts } from '@/services/api';
import { products as localProducts } from '@/data/products';

export function useProducts() {
  const [products, setProducts] = useState(localProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      try {
        const data = await getProducts();
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      } catch {
        if (!cancelled) {
          setProducts(localProducts);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return { products, loading };
}
