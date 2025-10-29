import { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import { apiPost } from "shared/apiService";
import { parseApiError } from "shared/apiErrorHandler";
import AlertMessage from "../components/AlertMessage";
import useAuthStore from "store/AuthStore";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { setLoginToken } = useAuthStore();
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigage = useNavigate()

  // ✅ Single onChange handler for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear error as user types
  };

  // ✅ Validation
  const validateForm = () => {
    const newErrors = {};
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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      loginHandler();
    }
  };

  const loginHandler= async () =>{
    setLoading(true);
    setAlert(null); 

    try {
      const response = await apiPost("/api/login", formData);
      setAlert({
        type: "success",
        message: "Login successful!",
        description: "Redirecting to homepage...",
      });

      // Example: Store token / redirect
      localStorage.setItem("token", JSON.stringify(response.data.token));
      setLoginToken(response.data.token)
      setTimeout(()=>{
        navigage('/')
      },[1000])
    } catch (error) {
      console.log(error)
      const parsedError = parseApiError(error, 404, "data", ["email", "password"]);

      if (parsedError.type === "setErrors") {
        setErrors(parsedError.errors);
      } else if (parsedError.type === "toast") {
        setAlert({
          type: "error",
          message: "Login failed",
          description: parsedError.message,
        });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Login to Your Account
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
          <div className="text-right -mt-4">
            <Link
              to="/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <Button loading={loading}/>
        </form>

        <p className="text-sm text-gray-600 text-center mt-6">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
