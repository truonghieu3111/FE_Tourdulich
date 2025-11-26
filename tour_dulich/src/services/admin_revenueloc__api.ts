export async function fetchRevenueByLocation(start: string, end: string) {
  const url = new URL("http://localhost:8080/api/admin/thong-ke/dia-diem", window.location.href);
  url.searchParams.set("from", start);
  url.searchParams.set("to", end);

  console.log("🔍 Calling API:", url.toString());

  const res = await fetch(url.toString(), { method: "GET" });
  
  console.log("📡 Response status:", res.status);
  
  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Error response:", errorText);
    throw new Error(`Server returned ${res.status}`);
  }
  
  const data = await res.json();
  console.log("✅ Data received:", data);
  return data;
}

export async function fetchInvoicesByLocation(locationId: string | number, start: string, end: string) {
  const url = new URL(`http://localhost:8080/api/admin/thong-ke/dia-diem/${locationId}`, window.location.href);
  url.searchParams.set("from", start);
  url.searchParams.set("to", end);

  console.log("🔍 Calling API:", url.toString());

  const res = await fetch(url.toString(), { method: "GET" });
  
  console.log("📡 Response status:", res.status);
  
  if (!res.ok) {
    const errorText = await res.text();
    console.error("❌ Error response:", errorText);
    throw new Error(`Server returned ${res.status}`);
  }
  
  const data = await res.json();
  console.log("✅ Data received:", data);
  return data;
}