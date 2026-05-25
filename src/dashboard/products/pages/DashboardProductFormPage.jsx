// features/dashboard/products/pages/DashboardProductFormPage.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import dashboardProductsService from "../../../services/dashboardProductsService";


function DashboardProductFormPage() {
  const { id }   = useParams();
  const navigate = useNavigate();
  const isEdit   = Boolean(id);

  const [defaultValues, setDefaultValues] = useState(null);
  const [loading,       setLoading]       = useState(isEdit);
  const [submitError,   setSubmitError]   = useState(null);

  // ===== جيب بيانات المنتج لو Edit =====
  useEffect(() => {
    if (!isEdit) return;

    const fetchProduct = async () => {
      try {
        const { data } = await dashboardProductsService.getById(id);

        // ⚠️ خلي الـ ids strings عشان الـ select يشتغل صح
        setDefaultValues({
          ...data,
          brandId:       String(data.brandId),
          categoryId:    String(data.categoryId),
          subcategoryId: String(data.subcategoryId),
          images:        data.images || [{ url: "" }],
        });
      } catch (err) {
        setSubmitError("فشل تحميل بيانات المنتج");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, isEdit]);

  // ===== Submit — بعت للـ API =====
  const handleSubmit = async (formData) => {
    try {
      setSubmitError(null);

      // ✅ الداتا اللي بتتبعت للـ API
      const payload = {
        name:          formData.name,
        description:   formData.description,
        brandId:       formData.brandId,
        categoryId:    formData.categoryId,
        subcategoryId: formData.subcategoryId,
        images:        formData.images, // [{ url: "..." }, { url: "..." }]
      };

      if (isEdit) {
        await dashboardProductsService.update(id, payload);
      } else {
        await dashboardProductsService.create(payload);
      }

      navigate("/dashboard/products");

    } catch (err) {
      // ❌ لو الـ API رجع error
      setSubmitError(err.response?.data?.message || "حصل خطأ، حاول تاني");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">جاري تحميل البيانات...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6">

      {/* الهيدر */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/dashboard/products")}
          className="text-gray-500 hover:text-black"
        >
          ← رجوع
        </button>
        <h1 className="text-2xl font-bold">
          {isEdit ? "تعديل المنتج" : "إضافة منتج جديد"}
        </h1>
      </div>

      {/* Error من الـ API */}
      {submitError && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-4">
          {submitError}
        </div>
      )}

      {/* الفورم */}
      <ProductForm
        onSubmit={handleSubmit}
        defaultValues={defaultValues}
        isLoading={loading}
      />

    </div>
  );
}

export default DashboardProductFormPage;