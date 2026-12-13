import { Logo, Container} from "../index";
import { Link } from "react-router-dom";
import UserMenu from "./UserMenu";
import { Sidebar } from "../Sidebar/Sidebar";

function Header() {
  
  return (
    <header className='sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur'>
      <Container>
        <nav className='flex justify-between items-center py-3'>
          <Sidebar/>
          <Link to='/'  className="flex items-center gap-2">
            <Logo/>
            <span className="text-xl font-bold text-indigo-600">NexStream</span>
          </Link>
          <UserMenu/>
        </nav>
      </Container>
    </header>
  )
}

export default Header;
