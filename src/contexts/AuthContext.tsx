import React, {
	createContext,
	useContext,
	useState,
	useEffect,
	ReactNode,
} from "react";
import { api } from "../services/api";

interface User {
	id: string;
	username: string;
	email: string;
	firstName: string;
	lastName: string;
	phone: number;
	role: "user" | "gymOwner";
}

interface AuthContextType {
	user: User | null;
	token: string | null;
	login: (username: string, password: string, role: string) => Promise<void>;
	signup: (userData: any) => Promise<void>;
	logout: () => void;
	loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};

interface AuthProviderProps {
	children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
	const [user, setUser] = useState<User | null>(null);
	const [token, setToken] = useState<string | null>(
		localStorage.getItem("token"),
	);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (token) {
			fetchUserProfile();
		} else {
			setLoading(false);
		}
	}, [token]);

	const fetchUserProfile = async () => {
		try {
			const response = await api.get("/user/getProfile");

			if (response.data) {
				setUser(response.data);
			}
		} catch (error: any) {
			if (error.response?.status === 401) {
				logout();
			} else {
				console.error("Profile fetch failed:", error);
			}
		} finally {
			setLoading(false);
		}
	};

	const login = async (username: string, password: string, role: string) => {
		try {
			const response = await api.post("/auth/Login", {
				username,
				password,
				role,
			});
			const { accessToken } = response.data;

			localStorage.setItem("token", accessToken);
			setToken(accessToken);
		} catch (error: any) {
			throw new Error(error.response?.data?.error || "Login failed");
		}
	};

	const signup = async (userData: any) => {
		try {
			await api.post("/auth/Signup", userData);
		} catch (error: any) {
			throw new Error(error.response?.data?.message || "Signup failed");
		}
	};

	const logout = () => {
		localStorage.removeItem("token");
		setToken(null);
		setUser(null);
	};

	const value = {
		user,
		token,
		login,
		signup,
		logout,
		loading,
	};

	return (
		<AuthContext.Provider value={value}>{children}</AuthContext.Provider>
	);
};
