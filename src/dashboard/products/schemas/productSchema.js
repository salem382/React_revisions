// features/dashboard/products/schemas/productSchema.js
import { z } from "zod";

export const productSchema = z.object({
  name:          z.string().min(3, "الاسم لازم يكون 3 حروف على الأقل"),
  description:   z.string().min(10, "الوصف قصير جداً"),
  brandId:       z.string().min(1, "اختار براند"),
  categoryId:    z.string().min(1, "اختار كاتيجوري"),
  subcategoryId: z.string().min(1, "اختار سب كاتيجوري"),
  images: z.array(
    z.object({ url: z.string().url("رابط الصورة مش صحيح") })
  ).min(1, "لازم تضيف صورة واحدة على الأقل"),
});