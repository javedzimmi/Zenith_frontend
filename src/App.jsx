import React, { useEffect, useState, lazy, Suspense } from 'react'
import Home from './Home'
import { Routes, Route } from "react-router-dom"

import Register from './pages/Register'
import Navbar from './componants/Navbar'
import { ToastContainer } from 'react-toastify'
import Profile from './componants/Profile'

const Dashboard = lazy(() => import("./componants/Dashboard.jsx"))
// import { startSession, registerSessionModal } from "./session/sessionManager"
// import { startActivityTracking, stopActivityTracking } from "./session/activityTracker.js"
// import SessionWarningModal from "./session/SessionWarningModal"
import OfflinePage from './pages/OfflinePage.jsx'
import Designation from './pages/settings/userManagement/Designation.jsx'
import Permission from './pages/role-permission/Permission.jsx'

const App = () => {
  const [showWarning, setShowWarning] = useState(false);

  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    }
  }, [])
  // if (!isOnline) {
  //   return <OfflinePage />
  // }
  // return <Dashboard />

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (!token) return;

  //   registerSessionModal(setShowWarning);
  //   startSession();
  //   startActivityTracking();

  //   return () => {
  //     stopActivityTracking();   // 👈 must
  //   };
  // }, []);

  return (
    <>


      {!isOnline && <OfflinePage />}

      {isOnline && (
        <div>
          <Navbar />
          <ToastContainer />
          {/* <SessionWarningModal
            open={showWarning}
            onClose={() => setShowWarning(false)}
          /> */}
          <Routes>
            <Route path='/' element={<Register />} />
            <Route path="/account" element={<Register />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/permission' element={<Permission />} />
            <Route path='/setting/user-managment/designation' element={<Designation />} />
            <Route path='/dashboard' element={<Suspense fallback={<div>Loading Dashboard...</div>}>
            
              <Dashboard />
            </Suspense>} />

          </Routes>
        </div>

      )}

    </>
  )
}

export default App
