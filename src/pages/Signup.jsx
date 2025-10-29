import { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";
import useAuthStore from "store/AuthStore";
import { parseApiError } from "shared/apiErrorHandler";
import { Link, useNavigate } from "react-router-dom";
import AlertMessage from "components/AlertMessage";
import { apiPost } from "shared/apiService";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { setLoginToken } = useAuthStore();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);
  const navigage = useNavigate();

  // ✅ Single onChange handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // ✅ Validation logic
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      signupHandler();
    }
  };

  const signupHandler = async () => {
    setLoading(true);
    setAlert(null);

    try {
      const response = await apiPost("/api/user/customer", formData);
      console.log(response);
      setAlert({
        type: "success",
        message: "Signup successful!",
        description: "Redirecting to homepage...",
      });

      // Example: Store token / redirect
      localStorage.setItem("token", JSON.stringify(response.data.token));
      setLoginToken(response.data.token);
      setTimeout(() => {
        navigage("/");
      }, [1000]);
    } catch (error) {
      console.log(error);
      const parsedError = parseApiError(error, 401, "data", [
        "name",
        "email",
        "password",
      ]);

      if (parsedError.type === "setErrors") {
        setErrors(parsedError.errors);
      } else if (parsedError.type === "toast") {
        setAlert({
          type: "error",
          message: "Signup failed",
          description: parsedError.message,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Create Your Account
        </h2>
        {alert && (
          <div className="mb-4">
            <AlertMessage
              type={alert.type}
              message={alert.message}
              description={alert.description}
              closable={true}
            />
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Full Name"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
          />

          <InputField
            label="Email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <InputField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
          />

          <InputField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            required
          />

          <Button loading={loading}/>
        </form>

        <p className="text-sm text-gray-600 text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
