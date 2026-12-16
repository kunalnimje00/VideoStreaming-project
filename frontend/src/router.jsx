import { createBrowserRouter } from "react-router-dom";

import App from './App'
import ProtectedRoutes from "./componets/Auth/ProtectedRoutes"
import GuestRoutes from "./componets/Auth/GuestRoutes"

import Home from "./pages/Home";
import Channel from "./pages/Channel";
import WatchVideo from "./pages/WatchVideo"
 
import Login from "./componets/Auth/Login"
import Signup from "./componets/Auth/Signup"


const router = createBrowserRouter([
    {
        path:"/",
        element:<App/>,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                element:<GuestRoutes/>,
                children:[
                    {path:"login", element:<Login/>},
                    {path:"signup", element:<Signup/>},
                ]
            },
            {
                element:<ProtectedRoutes/>,
                children:[
                    {
                        path: "watch/:videoId",
                        element: <WatchVideo />
                    },
                    {
                        path: "channel/:username",
                        element: <Channel />
                    },
                ]
            },
            

        ]
    }
])
export default router;