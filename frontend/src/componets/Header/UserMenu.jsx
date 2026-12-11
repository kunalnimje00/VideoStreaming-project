import React, { useState } from "react";
import {useSelector} from "react-redux";
import {Container} from "../index"


function UserMenu() {
    const authStatus = useSelector((state)=> state.auth.status);
    
    const [isOpen, setIsOpen] =useState(false);

    const dropItems =[
        {name:"My Profile", slug:'/myProfile', isactive:authStatus},
        {name:"My Channel", slug:'/myChannel', isactive:authStatus},
    ]

    return(
        <UserMenu className="">
            <Container>
                
            </Container>
        </UserMenu>
    )
}

export default UserMenu;