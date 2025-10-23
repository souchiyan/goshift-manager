import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:8080/signup", { username, password });
      alert("登録が完了しました！");
      navigate("/login");
    } catch (err) {
      alert("登録に失敗しました");
      console.error(err);
    }
  };

  return (
    <div>
      <h1>ユーザー登録</h1>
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
      <button onClick={handleSignup}>登録</button>

      {/* ✅ ログイン画面へのリンク */}
      <p>
        すでにアカウントをお持ちの方は{" "}
        <button onClick={() => navigate("/login")}>こちら</button> からログイン
      </p>
    </div>
  );
}

export default Signup;
