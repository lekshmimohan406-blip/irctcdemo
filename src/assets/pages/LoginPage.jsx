import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useNavigate();

  const Login = () => {
    const stores = JSON.parse(localStorage.getItem("user"));

    if (!stores) {
      alert("No user found");
      return;
    }

    if (stores.username === name && stores.password === pass) {
      alert("Login successful");
      navigate("/train-search"); // redirect to next page
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <>
      <div className="login">
        <div className="imgs">
          <img className="img1" src="irtcdlwd2.png" alt="" />
          <img className="img2" src="irtcdwld.png" alt="" />
        </div>
        <input
          type="text"
          placeholder="username"
          onChange={(e) => setName(e.target.value)}
        />
        <br></br>
        <div className="pass">
          <input
            type="password"
            placeholder="password"
            onChange={(e) => setPass(e.target.value)}
          />
        </div>
        <br></br>
        <button onClick={Login}>Login</button>

        <p>
          <Link to="/register-page">Register here</Link>
        </p>
      </div>
    </>
  );
}
