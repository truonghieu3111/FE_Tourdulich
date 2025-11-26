// API cho thống kê tour theo doanh thu
export async function fetchRevenueByTour(start: string, end: string) {
  const url = `http://localhost:8080/api/admin/thong-ke/tour?from=${start}&to=${end}`;
  
  console.log("🔍 Calling API:", url);

  const res = await fetch(url, { method: "GET" });
  
  console.log("📡 Response status:", res.status);
  
  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Error:", errorText);
    throw new Error(`Server returned ${res.status}`);
  }
  
  const data = await res.json();
  console.log("✅ Data:", data);
  return data;
}

// API cho danh sách hóa đơn theo tour
export async function fetchInvoicesByTour(maTour: string, start: string, end: string) {
  const url = `http://localhost:8080/api/admin/thong-ke/tour/${maTour}?from=${start}&to=${end}`;
  
  console.log("🔍 Calling API:", url);

  const res = await fetch(url, { method: "GET" });
  
  console.log("📡 Response status:", res.status);
  
  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Error:", errorText);
    throw new Error(`Server returned ${res.status}`);
  }
  
  const data = await res.json();
  console.log("✅ Data:", data);
  return data;
}