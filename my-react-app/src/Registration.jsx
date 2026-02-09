import { useState } from "react";

const Registration = () => {

  const [form, setForm] = useState({
    name: "",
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

      // Check existing email
      const checkUser = await fetch(
        `http://localhost:3001/users?email=${form.email}`
      );

      const userData = await checkUser.json();

      if (userData.length > 0) {
        setMessage("⚠ Email already exists");
        return;
      }

      // Add new user
      await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      setMessage("✅ Registration Successful");

      setForm({
        name: "",
        email: "",
        password: ""
      });

    } catch (error) {
      setMessage("Server Error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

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

      <button type="submit">Register</button>

      <p>{message}</p>
    </form>
  );
};

export default Registration;
