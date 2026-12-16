
import { useDispatch } from 'react-redux'
import { LogOut } from 'lucide-react'
import { logout as logoutAction } from '../../store/authslice'
import userService from '../../api/userService'

function LogoutBtn() {
    const dispatch = useDispatch()

    const logoutHandler = async () => {
        try {
            await userService.logoutUser()
            dispatch(logoutAction())
        } catch (error) {
            console.log("Logout failed:", error)
        }
    }

    return (
        <button
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
            onClick={logoutHandler}
        >
            <LogOut size={18} />
            <span>Logout</span>
        </button>
    )
}

export default LogoutBtn
