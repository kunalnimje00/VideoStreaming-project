import React, {useState} from "react";
import { Menu,X } from "lucide-react";
import { NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

function Sidebar() {
    const {authStatus} = useAuth();
    const [isOpen,setIsOpen] = useState(false);

    const generalNavItems = [
        { name: "Home", slug: "/", active: true },
        { name: "Tweets", slug: "/tweets", active:true},
        
    ]
    const myNavItems =[
        
        { name: "Subsriptions", slug: "/subscription", active: authStatus},
        { name: "History", slug: "/watchHistory", active: authStatus},
        { name: "Playlists", slug: "/playlists", active: authStatus},
        { name: "My Videos", slug: "/myVideos", active: authStatus},
        { name: "My Tweets", slug: "/myTweets", active: authStatus},
        { name: "Liked Videos", slug: "/likedVideos", active: authStatus},
    ]

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 w-full rounded-lg px-4 py-3 text-sm font-medium
        transition-all duration-200
        ${
            isActive
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`;

    return(
        <div className="relative">
            <button
                onClick={()=> setIsOpen(true)}
                className="rounded-lg p-2 hover:bg-slate-100">
                {isOpen ? <X size={24}/> : <Menu size={24}/>}
            </button>
        
            {isOpen && (
                <div className="absolute left-0 top-full mt-2 w-56 rounded-lg border bg-white p-2 shadow-lg">
                    {
                        <>
                            {generalNavItems.map((item) => (
                                <NavLink key={item.name}
                                to={item.slug}
                                end={item.slug ==="/"}
                                className={linkClass}
                                onClick={setIsOpen(false)}
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                            {authStatus 
                            && myNavItems.map((item) => (
                                <NavLink key={item.name}
                                to={item.slug}
                                end={item.slug ==="/"}
                                className={linkClass}
                                onClick={setIsOpen(false)}
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                        </>
                    }
                </div>
            )}
        </div>
    )
}
export default Sidebar

