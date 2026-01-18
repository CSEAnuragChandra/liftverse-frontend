import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import CouponsPage from "./pages/CouponsPage";
import GymsPage from "./pages/GymsPage";
import ProfilePage from "./pages/ProfilePage";
import ProtectedRoute from "./components/ProtectedRoute";
import AddGymPage from "./pages/AddGymPage";
import MyGymsPage from "./pages/MyGymPage";

function App() {
	return (
		<AuthProvider>
			<Router>
				<div className="min-h-screen bg-gray-50">
					<Navbar />
					<Routes>
						{/* Public Routes */}
						<Route path="/" element={<LandingPage />} />
						<Route path="/login" element={<LoginPage />} />
						<Route path="/signup" element={<SignupPage />} />

						{/* Dashboard (role decided INSIDE Dashboard.tsx) */}
						<Route
							path="/dashboard"
							element={
								<ProtectedRoute>
									<Dashboard />
								</ProtectedRoute>
							}
						/>

						{/* User Routes */}
						<Route
							path="/coupons"
							element={
								<ProtectedRoute roles={["user"]}>
									<CouponsPage />
								</ProtectedRoute>
							}
						/>

						<Route path="/gyms" element={<GymsPage />} />

						<Route
							path="/profile"
							element={
								<ProtectedRoute>
									<ProfilePage />
								</ProtectedRoute>
							}
						/>

						{/* Gym Owner Routes */}
						<Route
							path="/add-gym"
							element={
								<ProtectedRoute roles={["gymOwner"]}>
									<AddGymPage />
								</ProtectedRoute>
							}
						/>

						<Route
							path="/my-gyms"
							element={
								<ProtectedRoute>
									<MyGymsPage />
								</ProtectedRoute>
							}
						/>
					</Routes>
				</div>
			</Router>
		</AuthProvider>
	);
}

export default App;
