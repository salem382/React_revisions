// routes/index.jsx
import { useRoutes } from "react-router-dom";
import dashboardRoutes from "./dashboardroutes";

const allRoutes = [
  ...dashboardRoutes,
];

function AppRoutes() {
  return useRoutes(allRoutes);
}

export default AppRoutes;