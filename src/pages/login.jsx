import { Link } from "react-router-dom"
import Form from "../components/Fragments/FormLogin"
import AuthLayout from "../components/Layouts/AuthLayout"


const Login = () =>{
    return(
        <AuthLayout title = "Login">
            <Form />
            <div className="flex justify-center items-center mt-3.5">
            <p>Don't have an account? <Link to="/register" className="font-bold">Sign up</Link>
            </p>
            </div>
            
        </AuthLayout>
        
    )
}

export default Login;