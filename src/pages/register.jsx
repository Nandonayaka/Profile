
import { Link } from "react-router-dom";
import FormRegister from "../components/Fragments/FormRegister";
import AuthLayout from "../components/Layouts/AuthLayout"



const Register = () =>{
    return(
        <AuthLayout title = "Register">
            <FormRegister />
            <div className="flex justify-center items-center mt-3.5">
            <p>Don't have an account? <Link to="/Login" className="font-bold">Sign in</Link>
            </p>
            </div>
        </AuthLayout>
    )
}

export default Register;