import { createSlice } from "@reduxjs/toolkit";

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
  monthlySalary: {
    March: ["", "", "", "", ""],
    April: ["", "", "", "", ""],
    May: ["", "", "", "", ""],
    June: ["", "", "", "", ""],
    July: ["", "", "", "", ""],
    August: ["", "", "", "", ""],
    September: ["", "", "", "", ""],
    October: ["", "", "", "", ""],
    November: ["", "", "", "", ""],
    December: ["", "", "", "", ""],
    January: ["", "", "", "", ""],
    February: ["", "", "", "", ""]
  },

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
    updateMonthlySalary: (state, action) => {
  const { month, index, value } = action.payload;
  state.monthlySalary[month][index] = value;
},

    resetForm: () => initialState
  }
});

export const { updateField, setFormData, resetForm,updateMonthlySalary } = formSlice.actions;
export default formSlice.reducer;
