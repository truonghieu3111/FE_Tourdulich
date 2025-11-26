import { useEffect, useState } from "react";
import { getUsers } from "../../services/admin_user_api";

export default function UserList() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers()
      .then((data) => setUsers(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Đang tải dữ liệu...</p>;

  return (
    <div>
      <h2>Danh sách khách hàng</h2>

      <ul>
        {users.map((u) => (
          <li key={u.maUser}>
            {u.maUser} - {u.tenDangNhap} - <strong>{u.hoTen}</strong> - {u.email} - {u.soDienThoai} - {u.diaChi}
          </li>
        ))}
      </ul>
    </div>
  );
}
