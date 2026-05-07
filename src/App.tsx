import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import TaskPage from "./pages/TaskPage";
import Wallet from "./pages/Wallet";
import Profile from "./pages/Profile";
import SuperAdminLogin from "./pages/SuperAdminLogin";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import { AuthProvider } from "./auth/AuthProvider";
import ProtectedRoute from "./components/ProtectedRoute";
import { GoogleOAuthProvider } from '@react-oauth/google';


function App() {
  return (
    // Replace 'YOUR_GOOGLE_CLIENT_ID' with the ID from Google Cloud Console
    <GoogleOAuthProvider clientId="328421280721-hrrpnc49ed25af5h2c2h97smngoh1dc6.apps.googleusercontent.com">
      <AuthProvider>
        <BrowserRouter>
          <Toaster position="top-right" />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/superadmin-login" element={<SuperAdminLogin />} />

              
              {/* Protected Routes - General */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/task/:id" element={<TaskPage />} />
                <Route path="/wallet" element={<Wallet />} />
                <Route path="/profile" element={<Profile />} />
              </Route>

              {/* Protected Routes - Super Admin Only */}
              <Route element={<ProtectedRoute allowedRoles={["superadmin"]} />}>
                <Route path="/superadmin-dashboard" element={<SuperAdminDashboard />} />
              </Route>

              {/* Catch-all/Redirects */}
              <Route path="/task" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AnimatePresence>
        </BrowserRouter>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
