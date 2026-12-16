import Container from "../Container/Container";
import { Link } from "react-router-dom";
import Logo from "../Logo"
import UserMenu from "./UserMenu";
import Sidebar from "../Sidebar/Sidebar";

function Header() {
    return (
        <header className="sticky top-0 z-50 h-14 border-b border-slate-200 bg-white">
            <Container>
                <nav className="flex h-14 items-center justify-between">

                    <div className="flex items-center gap-3">
                        <Sidebar />

                        <Link to="/" className="flex items-center gap-2">
                            <Logo width="40px"/>
                            <span className="text-xl font-bold text-gray-700">
                                NexStream
                            </span>
                        </Link>
                    </div>

                    <UserMenu />

                </nav>
            </Container>
        </header>
    );
}

export default Header;
