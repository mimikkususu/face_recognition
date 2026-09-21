import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1 className="title">入退室管理システム</h1>

      <button className="button" onClick={() => navigate("/register")}>
        社員登録
      </button>

      <button className="button" onClick={() => navigate("/employees")}>
        社員一覧
      </button>

      <button className="button" onClick={() => navigate("/face")}>
        入室顔認証
      </button>

      <button className="button" onClick={() => navigate("/exit")}>
        退出顔認証
      </button>
    </div>
  );
}
