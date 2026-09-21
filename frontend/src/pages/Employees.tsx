import { useEffect, useState } from "react";
import { Employee } from "../types/Employee";
import { useNavigate } from "react-router-dom";

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // 初回ロード
  useEffect(() => {
    fetch("http://localhost:3001/api/employees")
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
  if (search === "") {
    // 検索欄が空 → 全件取得
    fetch("http://localhost:3001/api/employees")
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data);
      });
    return;
  }

  // 検索文字あり → 部分一致取得
  fetch(`http://localhost:3001/api/employees?name=${search}`)
    .then((res) => res.json())
    .then((data) => {
      setEmployees(data);
    });
}, [search]);


  const handleDelete = async (id: string) => {
    if (!window.confirm("削除しますか？")) return;

    await fetch(`http://localhost:3001/api/employees/${id}`, {
      method: "DELETE",
    });

    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  if (loading) return <p>読み込み中...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>社員一覧</h1>

      <input
        type="text"
        placeholder="名前で検索"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table border={1} cellPadding={10} style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>名前</th>
            <th>ステータス</th>
            <th>最終更新</th>
            <th>編集</th>
            <th>削除</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.status}</td>
              <td>{emp.lastUpdate.split("T")[0]}</td>
              <td>
                <button onClick={() => navigate(`/employees/edit/${emp.id}`)}>
                  編集
                </button>
              </td>
              <td>
                <button onClick={() => handleDelete(emp.id)}>削除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        style={{ marginTop: "30px", padding: "10px 20px" }}
        onClick={() => navigate("/")}
      >
        ホームに戻る
      </button>
    </div>
  );
}
