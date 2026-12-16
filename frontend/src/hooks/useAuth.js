import { useSelector } from "react-redux";

function useAuth() {
    const authStatus = useSelector((state)=>state.auth.status);
    const userData = useSelector((stata)=> stata.auth.userData);

    return {authStatus, userData};
}
export default useAuth;