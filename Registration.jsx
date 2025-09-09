import React, { useState } from "react";
import "./Registration.css"; // import css

const RegistrationForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const fields = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email", type: "email" },
    { name: "password", label: "Password", type: "password" }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSuccess("");
  };

  const validate = () => {
    const { name, email, password } = formData;
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.includes("@")) newErrors.email = "Valid email is required";
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      setSuccess("");
      return;
    }
    console.log("Form submitted!", formData);
    setErrors({});
    setSuccess("🎉 Form submitted successfully!");
    setFormData({ name: "", email: "", password: "" });
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", password: "" });
    setErrors({});
    setSuccess("");
  };

  return (
    <div className="form-container">
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        {fields.map(({ name, label, type }) => (
          <div key={name} className="form-group">
            <label>{label}:</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
            />
            {errors[name] && <span className="error">{errors[name]}</span>}
          </div>
        ))}
        <div className="button-group">
          <button type="submit" className="btn submit-btn">Submit</button>
          <button type="button" className="btn reset-btn" onClick={handleReset}>Reset</button>
        </div>
      </form>
      {success && <p className="success">{success}</p>}
    </div>
  );
};

export default RegistrationForm;
