import { Navigate, Outlet } from "react-router-dom"
import useAuth from "../../hooks/useAuth"


function GuestRoutes(){
    const {authStatus} = useAuth();
    return authStatus ? <Navigate to="/login" replace/> : <Outlet/> ;
}

export default GuestRoutes;