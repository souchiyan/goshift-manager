import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:8080/login", {
        username,
        password,
      });
      localStorage.setItem("token", res.data.token);
      alert("ログイン成功！");
      navigate("/home");
    } catch (err) {
      alert("ログイン失敗");
      console.error(err);
    }
  };

  return (
    <div>
      <h1>ログイン</h1>
      <input
        type="text"
        placeholder="ユーザー名"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="パスワード"
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>ログイン</button>

      {/* ✅ 新規登録画面へのリンク */}
      <p>
        アカウントをお持ちでない方は{" "}
        <button onClick={() => navigate("/signup")}>こちら</button> から登録
      </p>
    </div>
  );
}

export default Login;
