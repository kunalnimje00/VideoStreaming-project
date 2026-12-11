import React from "react";

import { Link, NavLink } from "react-router-dom";
import {useSelector} from "react-redux";

function Sidebar() {
    const authStatus = useSelector((state)=> state.auth.status)

    const generalNavItems = [
        { name: "Home", slug: "/", active: true },
        { name: "Tweets", slug: "/tweets", active:true},
        { name: "Subsription", slug: "/subscription", active: authStatus},
        
    ]
    const myNavItems =[
        { name: "History", slug: "/watchHistory", active: authStatus},
        { name: "Playlists", slug: "/playlists", active: authStatus},
        { name: "My Videos", slug: "/myVideos", active: authStatus},
        { name: "My Tweets", slug: "/myTweets", active: authStatus},
        { name: "Liked Videos", slug: "/likedVideos", active: authStatus},
    ]

    const linkClass = ({ isActive }) =>
    `flex items-center gap-3 w-full rounded-lg px-4 py-3 text-sm font-medium
    transition-all duration-200
    focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
    ${
        isActive
            ? "bg-indigo-50 text-indigo-700"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

    return(
        
    )
}
export default Sidebar

