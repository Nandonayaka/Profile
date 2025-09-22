import { Children } from "react";
import Form from "../Fragments/FormLogin"

const AuthLayout = (props) => {
    const {children, title} = props ;
    return(
      <div className="flex justify-center items-center min-h-screen">
        
        <div className="w-full max-w-xs">
          <h1 className="text-blue-600 text-4xl font-bold mb-3 ">{title}</h1>
          <p className="mb-3">
            Selamat datang, Silahkan isi di bawah ini
          </p>
            {children}
        </div>
        </div>
    )
}

export default AuthLayout;