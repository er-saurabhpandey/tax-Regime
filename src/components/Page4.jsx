import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
function Page4() {
    const nps = useSelector((state) => state.form.salarySheet[0].npsEmployer);
    
    const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-6 text-gray-800">
        NPS Deductions (Section 80CCD)
      </h2>

      <div className="space-y-6">

        {/* 80CCD(1) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border rounded-lg p-4 shadow-sm bg-white">
          <div>
            <p className="text-red-600 font-semibold">80CCD(1)</p>
            <p className="italic text-gray-700">Employee Contribution</p>
          </div>

          <div>
            <input
              type="number"
              placeholder="Auto-filled from salary (editable)"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              value={nps}
            />
            <p className="text-xs text-gray-500 mt-1">
              Automated data import from salary statement
            </p>
          </div>

          <div className="text-sm text-gray-600">
            Part of overall deduction limit under Chapter VI-A
          </div>
        </div>

        {/* 80CCD(1B) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border rounded-lg p-4 shadow-sm bg-white">
          <div>
            <p className="text-red-600 font-semibold">80CCD(1B)</p>
            <p className="italic text-gray-700">Employee Contribution</p>
          </div>

          <div>
            <input
              type="number"
              placeholder="Auto-filled (editable)"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Automated import + option to edit
            </p>
          </div>

          <div className="text-sm text-gray-600">
            Deduction up to ₹50,000 over and above ₹1,50,000 limit
          </div>
        </div>

        {/* 80CCD(2) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border rounded-lg p-4 shadow-sm bg-white">
          <div>
            <p className="text-red-600 font-semibold">80CCD(2)</p>
            <p className="italic text-gray-700">Employer’s Contribution</p>
          </div>

          <div>
            <input
              type="number"
              placeholder="Auto-filled (editable)"
              className="w-full px-4 py-2 border rounded-md bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">
              Automated import + option to edit
            </p>
          </div>

          <div className="text-sm text-gray-600">
            Allowed under new tax regime <br />
            <span className="font-medium text-gray-800">
              (80CCD(2), 80CCH(2), 80JJAA)
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-10">
        <button
          onClick={() => navigate("/page3")}
          className="px-8 py-2 border border-gray-400 rounded-md hover:bg-gray-100 transition"
        >
          Back
        </button>

        <button
          onClick={() => navigate("/page5")}
          className="px-8 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Page4
