import { useDispatch, useSelector } from "react-redux";
import { updateField, updateMonthlySalary } from "../formSlice";
import { useNavigate } from "react-router-dom";

const months = [
  "March","April","May","June","July","August",
  "September","October","November","December","January","February"
];

export default function Page3() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { monthlySalary, thirteenthMonthSalary, arrears, otherIncome, bankInterest } =
    useSelector((state) => state.form);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Monthly Salary</h2>

      {/* TABLE */}
      <div className="overflow-x-auto border">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Month</th>
              {[1,2,3,4,5].map((f) => (
                <th key={f} className="border p-2">Field {f}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {months.map((month) => (
              <tr key={month}>
                <td className="border p-2 font-medium">{month}</td>
                {monthlySalary[month].map((val, i) => (
                  <td key={i} className="border p-1">
                    <input
                      type="number"
                      value={val}
                      onChange={(e) =>
                        dispatch(
                          updateMonthlySalary({
                            month,
                            index: i,
                            value: e.target.value
                          })
                        )
                      }
                      className="w-full border px-2 py-1"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ADDITIONAL INCOME */}
      <h3 className="text-lg font-semibold mt-8 mb-4">
        Additional Income
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input
          label="13th Month Salary"
          value={thirteenthMonthSalary}
          onChange={(e) =>
            dispatch(updateField({ name: "thirteenthMonthSalary", value: e.target.value }))
          }
        />

        <Input
          label="Arrears"
          value={arrears}
          onChange={(e) =>
            dispatch(updateField({ name: "arrears", value: e.target.value }))
          }
        />

        <Input
          label="Other Income"
          value={otherIncome}
          onChange={(e) =>
            dispatch(updateField({ name: "otherIncome", value: e.target.value }))
          }
        />

        <Input
          label="Bank Interest"
          value={bankInterest}
          onChange={(e) =>
            dispatch(updateField({ name: "bankInterest", value: e.target.value }))
          }
        />
      </div>

      {/* NAVIGATION */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => navigate("/page2")}
          className="border px-6 py-2 rounded"
        >
          Back
        </button>

        <button
          onClick={() => navigate("/page4")}
          className="bg-indigo-600 text-white px-6 py-2 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}

const Input = ({ label, value, onChange }) => (
  <div>
    <label className="block text-sm font-medium mb-1">{label}</label>
    <input
      type="number"
      value={value}
      onChange={onChange}
      className="w-full border px-3 py-2 rounded"
    />
  </div>
);
