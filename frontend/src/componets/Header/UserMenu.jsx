import useAuth from "../../hooks/useAuth";
import Avatar from "../common/Avatar"
import LogoutBtn from "./LogoutBtn";
import { UserRound } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";



function UserMenu() {
    const {authStatus, userData} = useAuth();
    const [isOpen,setIsOpen] = useState(false);

    return(
        <div className="relative">
            <button 
                onClick={()=>authStatus && setIsOpen(true)}
            >
                {authStatus ? (
                    <Avatar src={userData?.avatar} alt="User Avatar"/>
                ):(
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
                        <UserRound size={22} className="text-slate-600"/>
                    </div>
                )}
            </button>
            {authStatus && isOpen (
                <div className="absolute right-0 mt-2 w-48 rounded-lg border bg-white p-2 shadow-lg">
                    {authStatus ? (
                        <>
                            <Link
                                to="/myProfile"
                                onClick={() => setIsOpen(false)}
                                className="block rounded-md px-3 py-2 hover:bg-slate-100"
                            >My Profile</Link>
                            <LogoutBtn/>
                        </>
                    ):(
                        <>
                            <Link
                                to="/login"
                                onClick={() => setIsOpen(false)}
                                className="block rounded-md px-3 py-2 hover:bg-slate-100"
                            >
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                onClick={() => setIsOpen(false)}
                                className="block rounded-md px-3 py-2 hover:bg-slate-100"
                            >
                                Signup
                            </Link>
                        </>
                    )
                    }
                </div>
            )}
        </div>
    )
}

export default UserMenu;