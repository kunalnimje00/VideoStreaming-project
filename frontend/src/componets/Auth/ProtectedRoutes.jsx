import { Navigate, Outlet } from "react-router-dom"
import useAuth from "../../hooks/auth"


function ProtectedRoutes(){
    const {authStatus} = useAuth();
    return authStatus ? <Outlet/> : <Navigate to="/login" replace/>
}

export default ProtectedRoutes;