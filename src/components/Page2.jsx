import { useSelector, useDispatch } from "react-redux";
import { updateField } from "../formSlice.js";
import { useNavigate } from "react-router-dom";

export default function Page2() {
  const formData = useSelector((state) => state.form);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    dispatch(
      updateField({
        name: e.target.name,
        value: e.target.value
      })
    );
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold mb-6">
        Office / DDO / Treasury
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="Office TAN" name="officeTan" value={formData.officeTan} onChange={handleChange} />
        <Input label="Office PAN" name="officePan" value={formData.officePan} onChange={handleChange} />

        <Input label="DDO Name" name="ddoName" value={formData.ddoName} onChange={handleChange} />
        <Input label="DDO Father Name" name="ddoFatherName" value={formData.ddoFatherName} onChange={handleChange} />

        <Input label="Treasury" name="treasury" value={formData.treasury} onChange={handleChange} />
        <Input label="Office Name" name="officeName" value={formData.officeName} onChange={handleChange} />

        <Input label="Office Address" name="officeAddress" value={formData.officeAddress} onChange={handleChange} />
        <Input label="City" name="officeCity" value={formData.officeCity} onChange={handleChange} />

        <Input label="State" name="officeState" value={formData.officeState} onChange={handleChange} />
        <Input label="PIN" name="officePin" value={formData.officePin} onChange={handleChange} />
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={() => navigate(-1)}
          className="border border-gray-500 px-6 py-2 rounded"
        >
          Back
        </button>

        <button
          onClick={() => navigate("/page3")}
          className="bg-indigo-600 text-white px-6 py-2 rounded"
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
