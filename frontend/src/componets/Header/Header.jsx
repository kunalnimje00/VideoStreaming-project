import React from 'react'
import { Logo, Container} from "../index"
import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  
  
  return (
    <header className='sticky top-0 z-50 border-slate-200 bg-white/90 backdrop-blur'>
      <Container>
        <nav className='flex flex-wrap items-center gap-y-2 py-3'>
          <Link to='/' className='mr-4 flex items-center'>
            <Logo/>
            <span>NexStream</span>
          </Link>
        </nav>
      </Container>
    </header>
  )
}

export default Header;
