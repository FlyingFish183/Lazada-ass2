import React, { useEffect, useState } from "react";

const SignUpForm = ({ defaultRole = "customer", hideRoleSelect = false }) => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    address: "",
    phone: "",
    img: "",
    role: defaultRole,
    businessName: "",
    shippingHub: "",
  });

  const [errors, setErrors] = useState({}); // store error messages
  const [touched, setTouched] = useState({}); // track if user touched a field

  useEffect(() => {
    setForm((prev) => ({ ...prev, role: defaultRole }));
  }, [defaultRole]);

  const validate = (field, value) => {
    let message = "";

    switch (field) {
      case "username":
        if (!value.trim()) message = "Username is required";
        break;
      case "password":
        if (!value.trim()) message = "Password is required";
        else if (value.length < 6) message = "Password must be at least 6 characters";
        break;
      case "confirmPassword":
        if (value !== form.password) message = "Passwords do not match";
        break;
      case "address":
        if (!value.trim()) message = "Address is required";
        break;
      case "phone":
        if (!/^\d{10,15}$/.test(value)) message = "Phone must be 10-15 digits";
        break;
      case "businessName":
        if (form.role === "seller" && !value.trim()) message = "Business name is required";
        break;
      case "shippingHub":
        if (form.role === "shipper" && !value.trim()) message = "Please choose a shipping hub";
        break;
      default:
        break;
    }

    return message;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // validate live
    if (touched[name]) {
      setErrors({ ...errors, [name]: validate(name, value) });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    setErrors({ ...errors, [name]: validate(name, value) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validate all fields
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      const err = validate(key, form[key]);
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);
    setTouched(
      Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    );

    if (Object.keys(newErrors).length > 0) return;

    console.log("New user registered:", form);
    alert(`Signed up as ${form.username} with role ${form.role}`);
  };

  const inputClass = (field) => {
    if (!touched[field]) return "w-full border border-black rounded px-3 py-2"; // default black
    return errors[field]
      ? "w-full border border-red-500 rounded px-3 py-2" // invalid
      : "w-full border border-green-500 rounded px-3 py-2"; // valid
  };

  return (
    <div className="max-w-sm mx-auto p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Username */}
        <div>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass("username")}
          />
          {touched.username && errors.username && (
            <p className="text-red-500 text-sm">{errors.username}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass("password")}
          />
          {touched.password && errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass("confirmPassword")}
          />
          {touched.confirmPassword && errors.confirmPassword && (
            <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
          )}
        </div>

        {/* Address */}
        <div>
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass("address")}
          />
          {touched.address && errors.address && (
            <p className="text-red-500 text-sm">{errors.address}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            className={inputClass("phone")}
          />
          {touched.phone && errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone}</p>
          )}
        </div>

        {/* Avatar */}
        <div>
          <input
            type="url"
            name="img"
            placeholder="Avatar image URL (optional)"
            value={form.img}
            onChange={handleChange}
            className="w-full border border-black rounded px-3 py-2"
          />
        </div>

        {/* Role */}
        {!hideRoleSelect ? (
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full border border-black rounded px-3 py-2"
          >
            <option value="customer">Customer</option>
            <option value="seller">Seller</option>
            <option value="shipper">Shipper</option>
          </select>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Role</span>
            <span className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-800 capitalize">
              {form.role}
            </span>
          </div>
        )}

        {/* Seller field */}
        {form.role === "seller" && (
          <div>
            <input
              type="text"
              name="businessName"
              placeholder="Business Name"
              value={form.businessName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass("businessName")}
            />
            {touched.businessName && errors.businessName && (
              <p className="text-red-500 text-sm">{errors.businessName}</p>
            )}
          </div>
        )}

        {/* Shipper field */}
        {form.role === "shipper" && (
          <div>
            <select
              name="shippingHub"
              value={form.shippingHub}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputClass("shippingHub")}
            >
              <option value="">Select shipping hub</option>
              <option value="north">North Hub</option>
              <option value="central">Central Hub</option>
              <option value="south">South Hub</option>
            </select>
            {touched.shippingHub && errors.shippingHub && (
              <p className="text-red-500 text-sm">{errors.shippingHub}</p>
            )}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-green-500 text-white rounded px-3 py-2 hover:bg-green-600"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
