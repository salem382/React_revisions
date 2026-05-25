import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "../schemas/productSchema";
import { useEffect } from "react";

function ProductForm({ onSubmit, defaultValues, isLoading }) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: defaultValues || {
      name: "",
      description: "",
      brandId: "",
      categoryId: "",
      subcategoryId: "",
      images: [{ url: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "images",
  });

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    }
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow-sm flex flex-col gap-5">
      {/* الاسم */}
      <div className="flex flex-col gap-2">
        <label className="font-medium">اسم المنتج</label>
        <input
          {...register("name")}
          className={`border p-2 rounded-lg outline-none transition ${
            errors.name ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-200"
          }`}
          placeholder="مثلاً: iPhone 15 Pro"
        />
        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
      </div>

      {/* الوصف */}
      <div className="flex flex-col gap-2">
        <label className="font-medium">الوصف</label>
        <textarea
          {...register("description")}
          rows="4"
          className={`border p-2 rounded-lg outline-none transition ${
            errors.description ? "border-red-500 focus:ring-red-200" : "focus:ring-blue-200"
          }`}
          placeholder="اكتب وصف تفصيلي للمنتج..."
        />
        {errors.description && <span className="text-red-500 text-sm">{errors.description.message}</span>}
      </div>

      {/* البراند والكاتيجوري */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex flex-col gap-2">
          <label className="font-medium">البراند</label>
          <select
            {...register("brandId")}
            className="border p-2 rounded-lg outline-none focus:ring-blue-200"
          >
            <option value="">اختار البراند</option>
            <option value="1">Apple</option>
            <option value="2">Samsung</option>
          </select>
          {errors.brandId && <span className="text-red-500 text-sm">{errors.brandId.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">الكاتيجوري</label>
          <select
            {...register("categoryId")}
            className="border p-2 rounded-lg outline-none focus:ring-blue-200"
          >
            <option value="">اختار الكاتيجوري</option>
            <option value="1">Mobiles</option>
            <option value="2">Laptops</option>
          </select>
          {errors.categoryId && <span className="text-red-500 text-sm">{errors.categoryId.message}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">السب كاتيجوري</label>
          <select
            {...register("subcategoryId")}
            className="border p-2 rounded-lg outline-none focus:ring-blue-200"
          >
            <option value="">اختار السب كاتيجوري</option>
            <option value="1">iOS</option>
            <option value="2">Android</option>
          </select>
          {errors.subcategoryId && <span className="text-red-500 text-sm">{errors.subcategoryId.message}</span>}
        </div>
      </div>

      {/* الصور */}
      <div className="flex flex-col gap-3">
        <label className="font-medium">صور المنتج (روابط)</label>
        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 items-start">
            <div className="flex-1 flex flex-col gap-1">
              <input
                {...register(`images.${index}.url`)}
                placeholder="رابط الصورة (URL)"
                className={`border p-2 rounded-lg w-full outline-none transition ${
                  errors.images?.[index]?.url ? "border-red-500" : ""
                }`}
              />
              {errors.images?.[index]?.url && (
                <span className="text-red-500 text-sm">{errors.images[index].url.message}</span>
              )}
            </div>
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="bg-red-50 text-red-500 px-3 py-2 rounded-lg hover:bg-red-100"
              >
                حذف
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => append({ url: "" })}
          className="self-start text-blue-600 hover:underline text-sm"
        >
          + إضافة صورة تانية
        </button>
        {errors.images && !Array.isArray(errors.images) && (
          <span className="text-red-500 text-sm">{errors.images.message}</span>
        )}
      </div>

      <hr className="my-2" />

      {/* زرار الحفظ */}
      <button
        type="submit"
        disabled={isLoading}
        className="bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition disabled:opacity-50"
      >
        {isLoading ? "جاري الحفظ..." : "حفظ المنتج"}
      </button>
    </form>
  );
}

export default ProductForm;
