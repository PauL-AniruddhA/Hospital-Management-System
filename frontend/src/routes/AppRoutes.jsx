import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import LoginPage from "../pages/auth/LoginPage";
// import AdminDashboard from "../pages/admin/AdminDashboard";
// import DoctorHome from "../pages/doctor/DocHome";
// import PatientDashboard from "../pages/patient/PatientDashboard";
import RegistrationPage from "../pages/auth/RegistrationPage";
import StaffSignUpPage from "../pages/auth/StaffSignUpPage";
import ReceptionistHome from "../pages/receptionist/ReceptionistHome";
// import AdminLayout from "../layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";
import HomePage from "../pages/public/home/HomePage";
import BookAppointments from "../pages/public/common/BookAppointments";
import PatientHomeSection from "../pages/patient/PatientHomeSection";
// import StaffLayout from "../layouts/StaffLayout";
// import StaffHome from "../pages/doctor/StaffHome";
// import StaffHome from "../STAFF/layouts/Staff_Layout/StaffHome";
import StaffHome from "../layouts/Staff_Layout/StaffHome";

import PharmaHome from "../layouts/Pharmacy_Layout/PharmaHome";
import EpharmaHome from "../pages/pharmacy/Public/EpharmaHome";
import EpharmaShop from "../pages/pharmacy/Public/EpharmaShop";
import EpharmaCheckOut from "../pages/pharmacy/Users/EpharmaCheckOut";
import AuthLayout from "../pages/auth/AuthLayout";
import AuthSuccessHub from "../pages/auth/AuthSuccessHub";
import ContactPage from "../pages/public/home/ContactPage";

function ScrollHandler() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

function AppRoutes() {
    return (
        <BrowserRouter>
            <ScrollHandler />
            <Routes>
                {/* Public Routes */}
                {/* <Route path="/staff" element={<StaffHome />} /> */}
                <Route path="/doc" element={<StaffHome entity="doctor" />} />
                <Route path="/admin" element={<StaffHome entity="admin" />} />
                <Route path="/receptionist" element={<StaffHome entity="receptionist" />} />
                <Route path="/" element={<HomePage />} />
                <Route element={<PharmaHome />}>
                    <Route path="/pharmacy" element={<EpharmaHome />} />
                    <Route path="/pharmacy/medicines" element={<EpharmaShop />} />
                    <Route path="/pharmacy/checkout" element={<EpharmaCheckOut />} />
                </Route>
                {/* <Route path="/pharmacy" element={<EpharmaHome/>} />
                <Route path="/pharmacy/" element={<EpharmaShop/>} /> */}
                {/* <Route path="/" element={<DoctorHome />} /> */}
                <Route path="/patient" element={< PatientHomeSection />} />
                {/* <Route path="/receptionist" element={<ReceptionistHome />} /> */}
                <Route path="/book-appointment" element={<BookAppointments />} />

                {/* Auth Routing */}
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegistrationPage />} />
                    <Route path="/staffRegister" element={<StaffSignUpPage />} />
                </Route>
                <Route path="/navigation" element={<AuthSuccessHub/>}/>
                <Route path="/contact" element={<ContactPage/>}/>

                {/* protected routes if token exists then only accessed */}

                {/* Admin Routing */}
                {/* <Route path="/admin" element={<ProtectedRoute allowedRole="ADMIN"><AdminLayout/></ProtectedRoute>}>
                    <Route index element={<AdminDashboard/>}/>
                </Route> */}

                {/* <Route path="/doctor/dashboard" element={<ProtectedRoute allowedRole="DOCTOR"><DoctorHome /></ProtectedRoute>} /> */}
                {/* <Route path="/patient/dashboard" element={<ProtectedRoute allowedRole="PATIENT"><PatientDashboard /></ProtectedRoute>} />  */}
                {/* <Route path="/receptionist/dashboard" element={<ProtectedRoute allowedRole="RECEPTIONIST"><ReceptionDashboard /></ProtectedRoute>} />  */}

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;







