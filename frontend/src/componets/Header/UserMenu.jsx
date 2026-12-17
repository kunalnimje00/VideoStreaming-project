import useAuth from "../../hooks/useAuth";
import { Avatar } from "../common";
import LogoutBtn from "./LogoutBtn";
import { UserRound } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function UserMenu() {
  const { authStatus, userData } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-center rounded-full p-0 leading-none transition hover:ring-2 hover:ring-[#284B63]"
      >
        {authStatus ? (
          <Avatar src={userData?.avatar} alt="User Avatar" />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B8DBD9]/40">
            <UserRound size={22} className="text-[#284B63]" />
          </div>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-40 rounded-xl border border-[#B8DBD9]/50 bg-white p-2 shadow-lg shadow-[#284B63]/10">
          {authStatus ? (
            <>
              <Link
                to="/myProfile"
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-[#284B63] transition hover:bg-[#B8DBD9]/30"
              >
                My Profile
              </Link>

              <LogoutBtn />
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-[#284B63] transition hover:bg-[#B8DBD9]/30"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-[#284B63] transition hover:bg-[#B8DBD9]/30"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default UserMenu;
