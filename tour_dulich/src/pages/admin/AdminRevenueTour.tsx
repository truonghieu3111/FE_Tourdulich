import { useState } from "react";
import {
  fetchRevenueByTour,
  fetchInvoicesByTour
} from "../../services/admin_revenuetour_api";

// ===== INTERFACE =====
interface RevenueTour {
  maTour: string;
  tenTour: string;
  diemKhoiHanh: string;
  diemDen: string;
  soKhachTrungBinh: number;
  tongDoanhThu: number;
}

interface Invoice {
  idHoaDon: number;
  tenKhachHang: string;
  ngayGioKhoiHanh: string;
  soLuongKhach: number;
  tongTien: number;
}

export default function AdminTourRevenue() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  const [tourList, setTourList] = useState<RevenueTour[]>([]);
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);
  
  const [loading, setLoading] = useState(false);

  // ===== XEM THỐNG KÊ =====
  const handleView = async () => {
    if (!startDate || !endDate) {
      alert("Vui lòng chọn ngày bắt đầu và ngày kết thúc");
      return;
    }

    setLoading(true);
    try {
      const data = await fetchRevenueByTour(startDate, endDate);
      setTourList(data);
      setInvoiceList([]);
    } catch (error) {
      console.error("❌ Lỗi:", error);
      alert("Không thể tải dữ liệu. Vui lòng kiểm tra backend.");
    } finally {
      setLoading(false);
    }
  };

  // ===== CHỌN TOUR =====
  const handleSelectTour = async (maTour: string) => {
    setLoading(true);
    try {
      const data = await fetchInvoicesByTour(maTour, startDate, endDate);
      setInvoiceList(data);
    } catch (error) {
      console.error("❌ Lỗi:", error);
      alert("Không thể tải hóa đơn.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        Thống kê tour theo doanh thu
      </h1>

      {/* ===== FORM CHỌN NGÀY ===== */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center" }}>
        <label>Từ ngày:</label>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />

        <label>Đến ngày:</label>
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          style={{ padding: "8px", border: "1px solid #ccc", borderRadius: "4px" }}
        />

        <button
          onClick={handleView}
          disabled={loading}
          style={{
            padding: "8px 16px",
            background: loading ? "#ccc" : "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Đang tải..." : "Xem thống kê"}
        </button>
      </div>

      {/* ===== BẢNG THỐNG KÊ TOUR ===== */}
      {tourList.length > 0 && (
        <div style={{ marginBottom: "40px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
            Danh sách tour
          </h2>
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #ddd" }}>
            <thead style={{ background: "#f3f4f6" }}>
              <tr>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Mã tour</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Tên tour</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Điểm khởi hành</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Điểm đến</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>SL khách TB</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Tổng doanh thu (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {tourList.map((item) => (
                <tr
                  key={item.maTour}
                  onClick={() => handleSelectTour(item.maTour)}
                  style={{ cursor: "pointer", background: "#fff" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#e5e7eb")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                >
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.maTour}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.tenTour}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.diemKhoiHanh}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.diemDen}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>
                    {item.soKhachTrungBinh.toFixed(1)}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "right" }}>
                    {Number(item.tongDoanhThu).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== BẢNG HÓA ĐƠN CHI TIẾT ===== */}
      {invoiceList.length > 0 && (
        <div>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
            Danh sách hóa đơn
          </h2>
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #ddd" }}>
            <thead style={{ background: "#f3f4f6" }}>
              <tr>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Mã HĐ</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Khách hàng</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Ngày giờ khởi hành</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Số lượng khách</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Tổng tiền (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {invoiceList.map((inv) => (
                <tr key={inv.idHoaDon}>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{inv.idHoaDon}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{inv.tenKhachHang}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                    {new Date(inv.ngayGioKhoiHanh).toLocaleString('vi-VN')}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>
                    {inv.soLuongKhach}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "right" }}>
                    {Number(inv.tongTien).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}