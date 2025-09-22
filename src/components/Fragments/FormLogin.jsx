import React from "react";
import { useNavigate } from "react-router-dom";
import Bu from "../Elements/Button/Btn";
import Index from "../Elements/input";

const Form = () => {
  const navigate = useNavigate();

  const HendleLogin = (event) => {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;

    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    navigate("/card"); // pindah ke route Card
  };

  return (
    <form onSubmit={HendleLogin}>
      <Index
        label="Email"
        type="email"
        placeholder="Isi email"
        name="email"
      />
      <Index
        label="Password"
        type="password"
        placeholder="*****"
        name="password"
      />
      <Bu text="Login" variant="bg-blue-600 text-white w-full " type="submit" />
    </form>
  );
};

export default Form;
