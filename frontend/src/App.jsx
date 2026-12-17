import { useEffect, useState } from 'react'
import { useDispatch } from "react-redux"
import { Outlet } from "react-router-dom";

import Header from "./componets/Header/Header"
import { login, logout } from "./store/authslice"
import userService from './api/userService';
import Loader from "./componets/common/Loader";


function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    userService.getCurrentUser()
      .then((res) => {
        const userData = res.data;
        if (userData) {
          dispatch(login({ userData }))
        }
        else {
          dispatch(logout());
        }
      })
      .catch(() => dispatch(logout()))
      .finally(() => setLoading(false))
  }, [dispatch])
  if (loading) {
    return (
      <Loader fullScreen />
    )
  }
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default App
