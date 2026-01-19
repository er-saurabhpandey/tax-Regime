import { createSlice } from "@reduxjs/toolkit";


const createEmptyRow = () => ({
  basic: "",
  da: "",
  hra: "",
  medical: "",
  cityAllowance: "",
  transport: "",
  npsEmployer: "",
  totalIncome: "",
  deductionsTotal: "",
  netIncome: "",
  incomeTax: ""
});

const initialState = {
  pan: "",
  gpfPran: "",
  name: "",
  mobile: "",
  postName: "",
  schoolName: "",
  schoolAddress: "",
  city: "",
  state: "",
  pinCode: "",
    // Page 2 fields
  officeTan: "",
  officePan: "",
  ddoName: "",
  ddoFatherName: "",
  treasury: "",
  officeName: "",
  officeAddress: "",
  officeCity: "",
  officeState: "",
  officePin: "",
    // ---------- Page 3 : Monthly Salary ----------

   salarySheet: Array.from({ length: 12 }, createEmptyRow),

  // ---------- Additional Income ----------
  thirteenthMonthSalary: "",
  arrears: "",
  otherIncome: "",
  bankInterest: ""
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    updateField: (state, action) => {
      state[action.payload.name] = action.payload.value;
    },
    setFormData: (state, action) => {
      return { ...state, ...action.payload };
    },
updateSalaryCell: (state, action) => {
   const { index, field, value } = action.payload;
      state.salarySheet[index][field] = value;
},

    resetForm: () => initialState
  }
});

export const { updateField, setFormData, resetForm,updateMonthlySalary,updateSalaryCell } = formSlice.actions;
export default formSlice.reducer;
