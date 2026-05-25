// features/dashboard/products/hooks/useDashboardProducts.js
import { useState, useEffect, useCallback } from "react";
import dashboardProductsService from "../../../services/dashboardProductsService";

function useDashboardProducts() {
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  // ===== جيب كل المنتجات =====
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await dashboardProductsService.getAll();
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.message || "فشل تحميل المنتجات");
    } finally {
      setLoading(false);
    }
  }, []);

  // ===== حذف منتج =====
  const deleteProduct = async (id) => {
    try {
      await dashboardProductsService.delete(id);
      // امسحه من الـ state مباشرة من غير ما تعمل request جديد
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "فشل الحذف");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, deleteProduct, refetch: fetchProducts };
}

export default useDashboardProducts;