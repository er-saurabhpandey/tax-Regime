import React from 'react'
import { useDispatch, useSelector } from "react-redux";
function Page4() {
    const salarySheet = useSelector((state) => state);
    console.log(salarySheet)
  return (
    <div>
        <h1>Page 4</h1>
    </div>
  )
}

export default Page4
