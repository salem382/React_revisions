// features/dashboard/products/pages/DashboardProductsPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useDashboardProducts from "../hooks/useDashboardProducts";
import ConfirmDialog from "../../../shared/components/ConfirmDialog";

function DashboardProductsPage() {
  const navigate = useNavigate();
  const { products, loading, error, deleteProduct, refetch } = useDashboardProducts();

  // ===== state الحذف =====
  const [deleteId,      setDeleteId]      = useState(null); // id المنتج اللي هيتحذف
  const [deleteLoading, setDeleteLoading] = useState(false);

  // ===== افتح الـ dialog =====
  const handleDeleteClick = (id) => setDeleteId(id);

  // ===== لغي الحذف =====
  const handleCancel = () => setDeleteId(null);

  // ===== تأكيد الحذف =====
  const handleConfirmDelete = async () => {
    try {
      setDeleteLoading(true);
      await deleteProduct(deleteId);
      setDeleteId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  // ===== Loading =====
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">جاري تحميل المنتجات...</p>
      </div>
    );
  }

  // ===== Error =====
  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 h-64 justify-center">
        <p className="text-red-500">{error}</p>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          حاول تاني
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">

      {/* ===== الهيدر ===== */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">المنتجات</h1>
        <button
          onClick={() => navigate("/dashboard/products/add")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + إضافة منتج
        </button>
      </div>

      {/* ===== الجدول ===== */}
      {products.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl">مفيش منتجات لحد دلوقتي</p>
          <button
            onClick={() => navigate("/dashboard/products/add")}
            className="mt-4 text-blue-500 underline"
          >
            أضف أول منتج
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-right">
            <thead className="bg-gray-50 text-gray-600 text-sm">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">الصورة</th>
                <th className="p-4">الاسم</th>
                <th className="p-4">البراند</th>
                <th className="p-4">الكاتيجوري</th>
                <th className="p-4">السب كاتيجوري</th>
                <th className="p-4">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-50 transition">

                  <td className="p-4 text-gray-500">{index + 1}</td>

                  {/* الصورة */}
                  <td className="p-4">
                    <img
                      src={product.images?.[0]?.url}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-lg border"
                    />
                  </td>

                  {/* الاسم */}
                  <td className="p-4 font-medium">{product.name}</td>

                  {/* البراند */}
                  <td className="p-4 text-gray-600">{product.brand?.name}</td>

                  {/* الكاتيجوري */}
                  <td className="p-4 text-gray-600">{product.category?.name}</td>

                  {/* السب كاتيجوري */}
                  <td className="p-4 text-gray-600">{product.subcategory?.name}</td>

                  {/* الإجراءات */}
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/dashboard/products/edit/${product.id}`)}
                        className="px-3 py-1 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 text-sm"
                      >
                        تعديل
                      </button>
                      <button
                        onClick={() => handleDeleteClick(product.id)}
                        className="px-3 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 text-sm"
                      >
                        حذف
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== Confirm Dialog ===== */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        message="هل أنت متأكد إنك عايز تحذف المنتج ده؟ مش هتقدر ترجعه!"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancel}
        isLoading={deleteLoading}
      />

    </div>
  );
}

export default DashboardProductsPage;