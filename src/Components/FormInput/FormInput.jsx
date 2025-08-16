import React from "react";
import { useState } from "react";
import "./FormInput.css";
const FormInput = ({ onFormSubmit }) => {
  const data = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  };
  const [formData, setFormData] = useState(data);

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(formData);
    onFormSubmit(formData);
    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  return (
    <div className="flex justify-center items-center ">
      <div className="flex  flex-col justify-start items-center ">
        <h1 className="text-3xl font-bold mb-4">Register</h1>

        <form
          className="flex flex-col w-90  space-y-4 bg-white p-6 rounded-lg shadow-md"
          onSubmit={submitHandler}
        >
          <label htmlFor="name">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <label htmlFor="email">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          <label htmlFor="confirm-password">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <input type="submit" value="Sign Up" />
        </form>
      </div>
    </div>
  );
};

export default FormInput;
