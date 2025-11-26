import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router";
import AdminLayout from "../layouts/AdminLayout";
import AdminUserList from "../pages/admin/AdminUserList";
import AdminRevenue from "../pages/admin/AdminRevenueLocation";
import AdminRevenueTour from "../pages/admin/AdminRevenueTour";
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout admin */}
         {/* Redirect từ trang chủ "/" */}
        <Route path="/" element={<Navigate to="/admin/khach-hang" />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="khach-hang" element={<AdminUserList />} />
          <Route path="thong-ke" element={<AdminRevenue />} />
          <Route path="thong-ke-tour" element={<AdminRevenueTour />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
