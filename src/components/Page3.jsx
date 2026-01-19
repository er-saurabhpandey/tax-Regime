import { useDispatch, useSelector } from "react-redux";
import { updateSalaryCell } from "../formSlice";
import { useNavigate } from "react-router-dom";

const months = [
  "March 25", "April 25", "May 25", "June 25", "July 25", "August 25",
  "September 25", "October 25", "November 25", "December 25",
  "January 26", "February 26"
];

const fields = [
  { key: "basic", label: "Basic" },
  { key: "da", label: "DA" },
  { key: "hra", label: "HRA" },
  { key: "medical", label: "Medical" },
  { key: "cityAllowance", label: "City Allow." },
  { key: "transport", label: "Transport" },
  { key: "npsEmployer", label: "Employer NPS" },
  { key: "totalIncome", label: "Total Income" },
  { key: "deductionsTotal", label: "Total Deduction" },
  { key: "netIncome", label: "Net Income" },
  { key: "incomeTax", label: "Income Tax" }
];

export default function Page3() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const salarySheet = useSelector((state) => state.form.salarySheet);

  return (
  <div className="p-4">
    <h2 className="text-xl font-semibold mb-4">
      Monthly Salary Statement
    </h2>

    {/* ================= DESKTOP TABLE ================= */}
    <div className="hidden md:block overflow-x-auto border rounded-lg shadow">
      <table className="min-w-full text-sm border-collapse">
        <thead className="sticky top-0 bg-indigo-600 text-white">
          <tr>
            <th className="border p-2">Month</th>
            {fields.map(f => (
              <th key={f.key} className="border p-2 whitespace-nowrap">
                {f.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {months.map((month, index) => (
            <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
              <td className="border p-2 font-medium">{month}</td>

              {fields.map(({ key }) => (
                <td key={key} className="border p-1">
                  <input
                    type="number"
                    value={salarySheet[index][key]}
                    onChange={(e) =>
                      dispatch(updateSalaryCell({
                        index,
                        field: key,
                        value: e.target.value
                      }))
                    }
                    className="w-full px-2 py-1 border rounded focus:ring-1 focus:ring-indigo-500"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* ================= MOBILE CARD VIEW ================= */}
    <div className="md:hidden space-y-6">
      {months.map((month, index) => (
        <div key={index} className="border rounded-lg shadow p-4 bg-white">
          <h3 className="font-semibold text-indigo-600 mb-3">
            {month}
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {fields.map(({ key, label }) => (
              <div key={key}>
                <label className="text-xs font-medium text-gray-600">
                  {label}
                </label>
                <input
                  type="number"
                  value={salarySheet[index][key]}
                  onChange={(e) =>
                    dispatch(updateSalaryCell({
                      index,
                      field: key,
                      value: e.target.value
                    }))
                  }
                  className="w-full mt-1 px-3 py-2 border rounded focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* ================= NAVIGATION ================= */}
    <div className="flex justify-between mt-8">
      <button
        onClick={() => navigate("/page2")}
        className="border px-6 py-2 rounded hover:bg-gray-100"
      >
        Back
      </button>

      <button
        onClick={() => navigate("/page4")}
        className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
      >
        Next
      </button>
    </div>
  </div>
);

}
