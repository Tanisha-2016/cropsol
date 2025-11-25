// import { useState, useEffect } from "react";
// import "../../styles/table.css";
// import { 
//   getCountriesAPI, 
//   getProvincesAPI,
//   getCategoriesAPI,
//   getCropProductsAPI
// } from "../../config/api";

// export default function AddUser({ onClose, onSave, initialData }) {
//   const [form, setForm] = useState({
//     name: initialData?.name || "",
//     email: initialData?.email || "",
//     mobile: initialData?.mobile || "",
//     password: "",
//     country: initialData?.country || "",
//     province: initialData?.province || "",
//     city: initialData?.city || "",
//     category: initialData?.category || [],
//     crop_product: initialData?.crop_product || [],
//     land_size: initialData?.land_size || "",
//     crop_production_last_year: initialData?.crop_production_last_year || "",
//   });

//   const [errors, setErrors] = useState({});
//   const [countries, setCountries] = useState([]);
//   const [provinces, setProvinces] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [cropProducts, setCropProducts] = useState([]);

//   // ---------------- FETCH COUNTRIES ----------------
//   useEffect(() => {
//     const fetchCountries = async () => {
//       const data = await getCountriesAPI();
//       setCountries(data);
//     };
//     fetchCountries();
//   }, []);

//   // ---------------- FETCH PROVINCES WHEN COUNTRY CHANGES ----------------
//   useEffect(() => {
//     if (!form.country) return;

//     const fetchProvinces = async () => {
//       const data = await getProvincesAPI(form.country);
//       setProvinces(data);
//     };
//     fetchProvinces();
//   }, [form.country]);

//   // ---------------- FETCH CATEGORIES ----------------
//   useEffect(() => {
//     const fetchCategories = async () => {
//       const data = await getCategoriesAPI();
//       setCategories(data);
//     };
//     fetchCategories();
//   }, []);

//   // ---------------- FETCH CROP PRODUCTS WHEN CATEGORY CHANGES ----------------
//   useEffect(() => {
//     if (!form.category.length) return;

//     const fetchCropProducts = async () => {
//       const data = await getCropProductsAPI(form.category);
//       setCropProducts(data);
//     };
//     fetchCropProducts();
//   }, [form.category]);

//   const handleChange = (e) => {
//     const { name, value, options } = e.target;

//     if (name === "category" || name === "crop_product") {
//       // handle multi-select
//       const selected = Array.from(options).filter(opt => opt.selected).map(opt => opt.value);
//       setForm({ ...form, [name]: selected });
//     } else {
//       setForm({ ...form, [name]: value });
//     }

//     setErrors({ ...errors, [name]: "" });
//   };

//   const handleSubmit = async () => {
//     const dataToSend = { ...form };
//     if (!initialData && !form.password.trim()) dataToSend.password = form.password;
//     if (!form.password) delete dataToSend.password;

//     try {
//       await onSave(dataToSend, setErrors);
//     } catch (e) {
//       console.log("Submit Error:", e);
//     }
//   };

//   return (
//     <div className="page-content">
//       <div className="page-header">
//         <h2 className="head-title">
//           {initialData ? "Edit User" : "Add User"}
//         </h2>
       
//        <div className="table-wrapper">
        
//         {/* Country */}
//         <div>
//           <label className="addcat-label">Country</label>
//           <select name="country" value={form.country} onChange={handleChange} className="addcat-input">
//             <option value="">Select Country</option>
//             {countries.map(c => <option key={c.iso2} value={c.iso2}>{c.name}</option>)}
//           </select>
//           {errors.country && <p style={{ color: "red" }}>{errors.country}</p>}
//         </div>

//         {/* Province */}
//         <div>
//           <label className="addcat-label">Province</label>
//           <select name="province" value={form.province} onChange={handleChange} className="addcat-input">
//             <option value="">Select Province</option>
//             {provinces.map(p => <option key={p} value={p}>{p}</option>)}
//           </select>
//           {errors.province && <p style={{ color: "red" }}>{errors.province}</p>}
//         </div>

//         {/* Category (multi-select) */}
//         <div>
//           <label className="addcat-label">Categories</label>
//           <select name="category" value={form.category} onChange={handleChange} className="addcat-input" multiple>
//             {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
//           </select>
//           {errors.category && <p style={{ color: "red" }}>{errors.category}</p>}
//         </div>

//         {/* Crop Products (multi-select based on category) */}
//         <div>
//           <label className="addcat-label">Crop Products</label>
//           <select name="crop_product" value={form.crop_product} onChange={handleChange} className="addcat-input" multiple>
//             {cropProducts.map(cp => <option key={cp.id} value={cp.id}>{cp.name}</option>)}
//           </select>
//           {errors.crop_product && <p style={{ color: "red" }}>{errors.crop_product}</p>}
//         </div>

//         {/* Other fields */}
//         {Object.keys(form).filter(key => !["country","province","category","crop_product"].includes(key)).map(key => (
//           <div key={key}>
//             <label className="addcat-label">{key.replace(/_/g," ")}</label>
//             <input
//               className="addcat-input"
//               name={key}
//               type={key === "password" ? "password" : "text"}
//               value={form[key]}
//               onChange={handleChange}
//             />
//             {errors[key] && <p style={{ color:"red", fontSize:"12px", marginTop:"2px"}}>{errors[key]}</p>}
//           </div>
//         ))}

//         <div className="addcat-actions">
//           <button className="addcat-cancel-btn" onClick={onClose}>Cancel</button>
//           <button className="addcat-save-btn" onClick={handleSubmit}>{initialData ? "Update" : "Save"}</button>
//         </div>
//        </div>



//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../../styles/table.css";

import { 
  getCountriesAPI, 
  getProvincesAPI,
  getCategoriesAPI,
  getCropProductsAPI
} from "../../config/api";

export default function AddUserPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    country: "",
    province: "",
    city: "",
    category: [],
    crop_product: [],
    land_size: "",
    crop_production_last_year: "",
  });

  const [errors, setErrors] = useState({});
  const [countries, setCountries] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cropProducts, setCropProducts] = useState([]);

  // ---------------- FETCH DATA ----------------
  useEffect(() => {
    getCountriesAPI().then(setCountries);
    getCategoriesAPI().then(setCategories);
  }, []);

  useEffect(() => {
    if (form.country) getProvincesAPI(form.country).then(setProvinces);
  }, [form.country]);

  useEffect(() => {
    if (form.category.length)
      getCropProductsAPI(form.category).then(setCropProducts);
  }, [form.category]);

  const handleChange = (e) => {
    const { name, value, options } = e.target;

    if (name === "category" || name === "crop_product") {
      const selected = Array.from(options)
        .filter((opt) => opt.selected)
        .map((opt) => opt.value);
      setForm({ ...form, [name]: selected });
    } else {
      setForm({ ...form, [name]: value });
    }

    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    let temp = {};
    if (!form.name.trim()) temp.name = "Name is required";
    if (!form.email.trim()) temp.email = "Email is required";
    if (!form.mobile.trim()) temp.mobile = "Mobile is required";
    if (!id && !form.password.trim()) temp.password = "Password is required";
    if (!form.country) temp.country = "Country is required";
    if (!form.province) temp.province = "Province is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    // save logic here…
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="head-title">{id ? "Edit User" : "Add User"}</div>

        <button className="new-user-btn" onClick={() => navigate("/users")}>
          ← Back to Users
        </button>
      </div>

      <div className="table-wrapper" style={{ padding: 20 }}>
        
        {/* Name */}
        <label className="addcat-label">Name</label>
        <input
          className="addcat-input"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error-text">{errors.name}</p>}

        {/* Email */}
        <label className="addcat-label">Email</label>
        <input
          className="addcat-input"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error-text">{errors.email}</p>}

        {/* Mobile */}
        <label className="addcat-label">Mobile</label>
        <input
          className="addcat-input"
          name="mobile"
          value={form.mobile}
          onChange={handleChange}
        />
        {errors.mobile && <p className="error-text">{errors.mobile}</p>}

        {/* Password */}
        {!id && (
          <>
            <label className="addcat-label">Password</label>
            <input
              className="addcat-input"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
            />
            {errors.password && <p className="error-text">{errors.password}</p>}
          </>
        )}

        {/* Country */}
        <label className="addcat-label">Country</label>
        <select
          className="addcat-input"
          name="country"
          value={form.country}
          onChange={handleChange}
        >
          <option value="">Select Country</option>
          {countries.map((c) => (
            <option key={c.iso2} value={c.iso2}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.country && <p className="error-text">{errors.country}</p>}

        {/* Province */}
        <label className="addcat-label">Province</label>
        <select
          className="addcat-input"
          name="province"
          value={form.province}
          onChange={handleChange}
        >
          <option value="">Select Province</option>
          {provinces.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {errors.province && <p className="error-text">{errors.province}</p>}

        {/* City */}
        <label className="addcat-label">City</label>
        <input
          className="addcat-input"
          name="city"
          value={form.city}
          onChange={handleChange}
        />

        {/* Categories */}
        <label className="addcat-label mt-4">Categories</label>
    <select
  className="addcat-input"
  name="category"
  multiple
  size={1}
  value={form.category}
  onChange={handleChange}
>
  {categories.map((c) => (
    <option key={c.id} value={c.id}>
      {c.name}
    </option>
  ))}
</select>

        {/* Crop Products */}
        <label className="addcat-label mt-4">Crop Products</label>
    <select
  className="addcat-input"
  name="crop_product"
  multiple
  size={1}
  value={form.crop_product}
  onChange={handleChange}
>
  {cropProducts.map((cp) => (
    <option key={cp.id} value={cp.id}>
      {cp.name}
    </option>
  ))}
</select>


        {/* Land Size */}
        <label className="addcat-label mt-4">Land Size</label>
        <input
          className="addcat-input"
          name="land_size"
          value={form.land_size}
          onChange={handleChange}
        />

        {/* Last Year Production */}
        <label className="addcat-label mt-4">Crop Production Last Year</label>
        <input
          className="addcat-input"
          name="crop_production_last_year"
          value={form.crop_production_last_year}
          onChange={handleChange}
        />

        <button
          className="new-user-btn"
          onClick={handleSubmit}
          style={{ marginTop: 20 }}
        >
          {id ? "Update User" : "Create User"}
        </button>
      </div>
    </div>
  );
}

