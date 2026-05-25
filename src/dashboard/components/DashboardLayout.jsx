// features/dashboard/components/DashboardLayout.jsx
import { Outlet, NavLink } from "react-router-dom";

const navItems = [
  { label: "الرئيسية",      path: "/dashboard" },
  { label: "المنتجات",      path: "/dashboard/products" },
  { label: "الكاتيجوري",    path: "/dashboard/categories" },
  { label: "السب كاتيجوري", path: "/dashboard/subcategories" },
  { label: "البراند",       path: "/dashboard/brands" },
];

function DashboardLayout() {
  return (
    <div className="flex h-screen">

      {/* السيدبار */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col gap-2 p-4">
        <h1 className="text-xl font-bold mb-6">لوحة التحكم</h1>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/dashboard"}
            className={({ isActive }) =>
              `p-3 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </aside>

      {/* المحتوى */}
      <main className="flex-1 overflow-auto p-6 bg-gray-100">
        <Outlet /> {/* هنا بتتعرض كل صفحات الداشبورد */}
      </main>

    </div>
  );
}

export default DashboardLayout;