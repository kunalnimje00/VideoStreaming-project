import { useDispatch } from 'react-redux'
import { logout as logoutAction } from '../../store/authslice'
import userService from '../../api/userService'

function LogoutBtn() {
  const dispatch = useDispatch()

  const logoutHandler = async ()=>{
    try {
        await userService.logoutUser()
        dispatch(logoutAction())
    } catch (error) {
        console.log("Logout failed:", error)
    }
  }

  return (
    <button
        className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
        onClick={logoutHandler}
    >
        Logout
    </button>
  )
}

export default LogoutBtn