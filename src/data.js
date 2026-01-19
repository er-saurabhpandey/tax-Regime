import { configureStore } from "@reduxjs/toolkit";
import formReducer from "./formSlice";
const dataBase = configureStore({
reducer:{
    form: formReducer
}
})


export default dataBase