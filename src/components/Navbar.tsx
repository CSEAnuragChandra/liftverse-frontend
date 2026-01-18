import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const Navbar = () => {
	const { user, logout, loading } = useAuth();
	console.log(user);

	const navigate = useNavigate();
	const [open, setOpen] = useState(false);

	const handleLogout = () => {
		logout();
		navigate("/login");
		setOpen(false);
	};

	
	if (loading) {
		return null;
	}

	return (
		<nav className="bg-white border-b shadow-sm">
			<div className="max-w-7xl mx-auto px-4">
				<div className="flex justify-between items-center h-16">
					
					<Link to="/" className="flex items-center space-x-3">
						
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="lucide lucide-dumbbell h-12 w-12 text-purple-600"
						>
							<path d="m6.5 6.5 11 11" />
							<path d="m21 21-1-1" />
							<path d="m3 3 1 1" />
							<path d="m18 22 4-4" />
							<path d="m2 6 4-4" />
							<path d="m3 10 7-7" />
							<path d="m14 21 7-7" />
						</svg>

						
						<span className="text-2xl font-bold text-gray-900">
							LiftVerse
						</span>
					</Link>

					
					<div className="hidden md:flex items-center gap-6">
						<Link to="/gyms" className="hover:text-blue-600">
							Gyms
						</Link>

						{user && (
							<>
								<Link
									to="/dashboard"
									className="hover:text-blue-600"
								>
									Dashboard
								</Link>

								{/* USER LINKS */}
								{user.role === "user" && (
									<Link
										to="/coupons"
										className="hover:text-blue-600"
									>
										Coupons
									</Link>
								)}

								{/* GYM OWNER LINKS */}
								{user.role === "gymOwner" && (
									<>
										<Link
											to="/add-gym"
											className="hover:text-blue-600"
										>
											Add Gym
										</Link>
										<Link
											to="/my-gyms"
											className="hover:text-blue-600"
										>
											My Gyms
										</Link>
									</>
								)}

								<Link
									to="/profile"
									className="hover:text-blue-600"
								>
									{user.firstName}
								</Link>

								<button
									onClick={handleLogout}
									className="text-red-600 hover:underline"
								>
									Logout
								</button>
							</>
						)}

						{!user && (
							<>
								<Link to="/login">Login</Link>
								<Link
									to="/signup"
									className="bg-blue-600 text-white px-4 py-2 rounded"
								>
									Sign Up
								</Link>
							</>
						)}
					</div>

					{/* MOBILE BUTTON */}
					<button
						className="md:hidden text-2xl"
						onClick={() => setOpen(!open)}
					>
						☰
					</button>
				</div>

				{/* MOBILE MENU */}
				{open && (
					<div className="md:hidden py-4 space-y-3">
						<Link to="/gyms" onClick={() => setOpen(false)}>
							Gyms
						</Link>

						{user && (
							<>
								<Link
									to="/dashboard"
									onClick={() => setOpen(false)}
								>
									Dashboard
								</Link>

								{user.role === "user" && (
									<Link
										to="/coupons"
										onClick={() => setOpen(false)}
									>
										Coupons
									</Link>
								)}

								{user.role === "gymOwner" && (
									<>
										<Link
											to="/add-gym"
											onClick={() => setOpen(false)}
										>
											Add Gym
										</Link>
										<Link
											to="/my-gyms"
											onClick={() => setOpen(false)}
										>
											My Gyms
										</Link>
									</>
								)}

								<Link
									to="/profile"
									onClick={() => setOpen(false)}
								>
									Profile
								</Link>

								<button
									onClick={handleLogout}
									className="text-red-600 block"
								>
									Logout
								</button>
							</>
						)}

						{!user && (
							<>
								<Link to="/login">Login</Link>
								<Link to="/signup">Sign Up</Link>
							</>
						)}
					</div>
				)}
			</div>
		</nav>
	);
};

export default Navbar;
