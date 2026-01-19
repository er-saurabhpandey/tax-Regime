import React from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateField } from "../formSlice";

export default function Page1() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // 🔥 DATA COMING FROM REDUX (NOT useState)
  const formData = useSelector((state) => state.form);

  const handleChange = (e) => {
    dispatch(
      updateField({
        name: e.target.name,
        value: e.target.value
      })
    );
  };

  const handleNext = () => {
    navigate("/page2");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold mb-6">
        Personal & Post Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="PAN" name="pan" value={formData.pan} onChange={handleChange} />
        <Input label="GPF / PRAN No." name="gpfPran" value={formData.gpfPran} onChange={handleChange} />

        <Input label="Name" name="name" value={formData.name} onChange={handleChange} />
        <Input label="Mobile No." name="mobile" value={formData.mobile} onChange={handleChange} />

        <Input label="Name of Post" name="postName" value={formData.postName} onChange={handleChange} />
        <Input label="School Name" name="schoolName" value={formData.schoolName} onChange={handleChange} />

        <Input label="School Address" name="schoolAddress" value={formData.schoolAddress} onChange={handleChange} />
        <Input label="City" name="city" value={formData.city} onChange={handleChange} />

        <Input label="State" name="state" value={formData.state} onChange={handleChange} />
        <Input label="PIN Code" name="pinCode" value={formData.pinCode} onChange={handleChange} />
      </div>

      <div className="mt-8">
        <button
          onClick={handleNext}
          className="bg-indigo-600 text-white px-8 py-2 rounded hover:bg-indigo-700"
        >
          Next
        </button>
      </div>
    </div>
  );
}

const Input = ({ label, name, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      type="text"
      name={name}
      value={value}
      onChange={onChange}
      className="w-full border border-gray-400 rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500"
    />
  </div>
);
