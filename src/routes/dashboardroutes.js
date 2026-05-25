import DashboardLayout           from "../dashboard/components/DashboardLayout";
import DashboardHomePage         from "../dashboard/pages/DashboardHomePage";
import DashboardProductsPage     from "../dashboard/products/pages/DashboardProductsPage";
import DashboardProductFormPage  from "../dashboard/products/pages/DashboardProductFormPage";


const dashboardRoutes = [
  {
    path: "/dashboard",
    element: (
      <DashboardLayout /> 
    ),
    children: [
      { index: true,                    element: <DashboardHomePage /> },

      // Products
      { path: "products",               element: <DashboardProductsPage /> },
      { path: "products/add",           element: <DashboardProductFormPage /> },
      { path: "products/edit/:id",      element: <DashboardProductFormPage /> },
    ],
  },
];

export default dashboardRoutes;