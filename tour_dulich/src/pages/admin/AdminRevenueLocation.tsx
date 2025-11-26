import { useState } from "react";
import {
  fetchRevenueByLocation,
  fetchInvoicesByLocation
} from "../../services/admin_revenueloc__api";

// ===== INTERFACE =====
interface RevenueLocation {
  maDiaDiem: number;
  tenDiaDiem: string;
  soTour: number;
  tongLuotKhach: number;
  tongDoanhThu: number;
}

interface Invoice {
  idHoaDon: number;
  tenKhachHang: string;
  ngayKhoiHanh: string;
  tenTour: string;
  soLuongKhach: number;
  tongTien: number;
}

// Thêm hàm này vào đầu component (sau các interface)
const formatDateForAPI = (dateStr: string): string => {
  // Nếu đã đúng format yyyy-mm-dd thì return luôn
  if (dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
    return dateStr;
  }
  
  // Nếu là dd/mm/yyyy thì chuyển sang yyyy-mm-dd
  const parts = dateStr.split('/');
  if (parts.length === 3) {
    const [day, month, year] = parts;
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  
  return dateStr;
};

export default function AdminRevenue() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  const [revenueList, setRevenueList] = useState<RevenueLocation[]>([]);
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
      const formattedStart = formatDateForAPI(startDate);
      const formattedEnd = formatDateForAPI(endDate);
    
      console.log("📅 Dates:", { startDate, endDate, formattedStart, formattedEnd });
    
      const data = await fetchRevenueByLocation(formattedStart, formattedEnd);
      setRevenueList(data);
      setInvoiceList([]);
    } catch (error) {
      console.error("Lỗi khi tải thống kê:", error);
      alert("Không thể tải dữ liệu. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  // ===== CHỌN ĐỊA ĐIỂM =====
  const handleSelectLocation = async (locationId: number) => {
    setLoading(true);
    try {
      const data = await fetchInvoicesByLocation(locationId, startDate, endDate);
      setInvoiceList(data);
    } catch (error) {
      console.error("Lỗi khi tải hóa đơn:", error);
      alert("Không thể tải hóa đơn. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        Thống kê doanh thu theo địa điểm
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
            background: "#3b82f6",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Đang tải..." : "Xem thống kê"}
        </button>
      </div>

      {/* ===== BẢNG DOANH THU THEO ĐỊA ĐIỂM ===== */}
      {revenueList.length > 0 && (
        <div style={{ marginBottom: "40px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
            Danh sách địa điểm
          </h2>
          <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #ddd" }}>
            <thead style={{ background: "#f3f4f6" }}>
              <tr>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Địa điểm</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Số tour</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Lượt khách</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Tổng doanh thu (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {revenueList.map((item) => (
                <tr
                  key={item.maDiaDiem}
                  onClick={() => handleSelectLocation(item.maDiaDiem)}
                  style={{
                    cursor: "pointer",
                    background: "#fff"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#e5e7eb")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                >
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.tenDiaDiem}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>{item.soTour}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>{item.tongLuotKhach}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "right" }}>
                    {item.tongDoanhThu.toLocaleString()}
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
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Thời gian khởi hành</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Tên tour</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Số khách</th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>Tổng tiền (VNĐ)</th>
              </tr>
            </thead>
            <tbody>
              {invoiceList.map((inv) => (
                <tr key={inv.idHoaDon}>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{inv.idHoaDon}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{inv.tenKhachHang}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{inv.ngayKhoiHanh}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>{inv.tenTour}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "center" }}>{inv.soLuongKhach}</td>
                  <td style={{ border: "1px solid #ddd", padding: "10px", textAlign: "right" }}>
                    {inv.tongTien.toLocaleString()}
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