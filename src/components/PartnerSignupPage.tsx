import { useState } from "react";
import { Link } from "react-router-dom";

interface PasswordValidation {
  length: boolean;
  uppercase: boolean;
  lowercase: boolean;
  number: boolean;
  special: boolean;
}

export default function PartnerSignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "",
    password: "",
    terms: false,
  });

  const [passwordValidation, setPasswordValidation] =
    useState<PasswordValidation>({
      length: false,
      uppercase: false,
      lowercase: false,
      number: false,
      special: false,
    });

  const [showPasswordFeedback, setShowPasswordFeedback] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    if (name === "phone") {
      // Allow only digits and limit to 10 characters
      const numericValue = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: numericValue }));
    } else if (name === "password") {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setShowPasswordFeedback(true);
      validatePassword(value);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const validatePassword = (password: string) => {
    const validation = {
      length: password.length >= 7,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[@$!%*?&]/.test(password),
    };
    setPasswordValidation(validation);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if password meets all requirements
    const isPasswordValid = Object.values(passwordValidation).every(Boolean);

    if (!isPasswordValid) {
      alert("Please ensure your password meets all requirements");
      return;
    }

    if (!formData.category) {
      alert("Please select a category");
      return;
    }

    if (!formData.terms) {
      alert("Please accept the terms and conditions");
      return;
    }

    // Handle form submission here
    console.log("Partner form submitted:", formData);
    alert("Partner registration successful! (This is a demo)");
  };

  const categoryOptions = [
    { value: "", label: "Select Category" },
    { value: "dealer", label: "Dealer" },
    { value: "manufacturer", label: "Manufacturer" },
    { value: "channel_partner", label: "Channel Partner" },
  ];

  return (
    <div className="h-screen flex flex-col lg:flex-row font-sans">
      {/* Left Section */}
      <div className="lg:w-1/2 w-full bg-gradient-to-b from-[#be123c] to-[#FFD32C] text-white flex flex-col justify-center">
        <div className="p-8 lg:p-12">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">
            Are you ready to join the Bid Sutra Marketplace seller community?
          </h1>
          <p className="mb-6 lg:mb-8 text-base lg:text-lg">
            Remember these helpful tips before you start to fill out your
            application?
          </p>
          <ul className="space-y-4 text-sm lg:text-base">
            <li className="flex items-center space-x-3">
              <span className="bg-white/20 rounded-full p-1">✅</span>
              <span>
                Your progress will not be saved if you close this browser tab
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="bg-white/20 rounded-full p-1">✅</span>
              <span>
                The registration process should take few minutes if you have all
                your information available (see below).
              </span>
            </li>
          </ul>
          <p className="mt-6 lg:mt-8 text-xs lg:text-sm uppercase tracking-wider">
            Please have this required information available when completing the
            application
          </p>
          <p className="mt-4 text-xs lg:text-sm uppercase tracking-wider font-bold">
            PAN Number | GST Number | Bank Details
          </p>
        </div>
        <div className="mt-6 lg:mt-auto flex justify-center">
          <div className="w-full lg:w-full bg-white/10 rounded-lg mx-8 p-8 flex items-center justify-center">
            <div className="text-6xl">🏢</div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="lg:w-1/2 w-full flex items-center justify-center p-6 lg:p-0">
        <div className="w-full max-w-md">
          <h2 className="text-2xl lg:text-3xl font-bold mb-2">
            Partner SignUp
          </h2>
          <p className="mb-6 text-gray-500 text-sm lg:text-base">
            Join our marketplace as a partner
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your Email id to verify"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Enter your Phone Number"
              value={formData.phone}
              onChange={handleInputChange}
              inputMode="numeric"
              maxLength={10}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              required
            >
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            {showPasswordFeedback && (
              <div className="mt-2 text-sm text-gray-600">
                <p className="pl-5 space-y-1">
                  Password must be{" "}
                  <span
                    className={
                      passwordValidation.length
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    At least 7 characters
                  </span>
                  ,{" "}
                  <span
                    className={
                      passwordValidation.uppercase
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    1 uppercase letter (A-Z)
                  </span>
                  ,{" "}
                  <span
                    className={
                      passwordValidation.lowercase
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    1 lowercase letter (a-z)
                  </span>
                  ,{" "}
                  <span
                    className={
                      passwordValidation.number
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    1 number (0-9)
                  </span>{" "}
                  &{" "}
                  <span
                    className={
                      passwordValidation.special
                        ? "text-green-600"
                        : "text-red-500"
                    }
                  >
                    1 special character (@$!%*?&)
                  </span>
                </p>
              </div>
            )}

            <div className="mt-4 flex items-center">
              <input
                id="termsCheckbox"
                name="terms"
                type="checkbox"
                checked={formData.terms}
                onChange={handleInputChange}
                className="mr-2"
                required
              />
              <label htmlFor="termsCheckbox" className="text-sm text-gray-700">
                I agree to{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  Bid Sutra's Terms & Conditions
                </a>
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-b from-[#FFD32C] to-[#be123c] text-white py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              Register as Partner
            </button>
          </form>

          <p className="text-left text-gray-500 text-xs lg:text-sm mt-2">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Sign In
            </Link>
          </p>

          <p className="text-center mt-4">
            <Link
              to="/"
              className="text-blue-600 font-medium hover:underline text-sm"
            >
              ← Back to Home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
