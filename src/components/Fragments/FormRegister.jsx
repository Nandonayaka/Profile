import React from "react";
import Bu from "../Elements/Button/Btn";
import Index from "../Elements/input";

const FormRegister = () => {
    return(
        <form action="">
            <Index
              label="Fullname"
              type="text"
              placeholder="Username"
              name="fullname"
            ></Index>

            <Index
              label="Email"
              type="email"
              placeholder="Isi email"
              name="email"
            ></Index>

            <Index
              label="Password"
              type="Password"
              placeholder="*****"
              name="Password"
            ></Index>

            <Index
              label="Confirm Password"
              type="Password"
              placeholder="*****"
              name="Password"
            ></Index>

            <Bu text="Register" variant="bg-blue-600 text-white w-full "></Bu>
          </form>
    )
}
export default FormRegister;