import { useState } from "react";

const Login = () => {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:3001/users?email=${form.email}&password=${form.password}`
      );

      const data = await res.json();

      if (data.length > 0) {
        setMessage("✅ Login Successful");
      } else {
        setMessage("❌ Invalid Credentials");
      }

    } catch (error) {
      setMessage("Server Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        type="text"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />

      <button type="submit">Login</button>

      <p>{message}</p>
    </form>
  );
};

export default Login;
