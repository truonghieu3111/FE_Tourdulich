import { Link, Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      
      {/* MENU bên trái */}
      <aside style={{ width: "240px", background: "#222", color: "#fff", padding: "20px" }}>
        <h2>ADMIN MENU</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link to="/admin/khach-hang" style={{ color: "#fff" }}>Quản lý khách hàng</Link></li>
          <li><Link to="/admin/thong-ke" style={{ color: "#fff" }}>Thống kê doanh thu theo địa điểm</Link></li>
          <li><Link to="/admin/thong-ke-tour" style={{ color: "#fff" }}>Thống kê doanh thu theo tour</Link></li>
        </ul>
      </aside>

      {/* Nội dung */}
      <main style={{ flex: 1, padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}
