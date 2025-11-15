import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  const [username, setusername] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();

  const sign = () => {
    if (!username || !email || !password) {
      alert("Complete your signup page");
      return;
    }

    const user = { username, email, password };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Successfully completed");
    navigate("/"); // Go to login page
  };

  return (
    <>
      <div className="register">
        <h3>Username</h3>
        <input type="text" onChange={(e) => setusername(e.target.value)} />

        <h3>Email</h3>
        <input type="text" onChange={(e) => setemail(e.target.value)} />

        <h3>Password</h3>
        <input type="password" onChange={(e) => setpassword(e.target.value)} />
        <br></br>

        <button onClick={sign}>Sign up</button>
      </div>
    </>
  );
}
