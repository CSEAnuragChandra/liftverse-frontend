import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../services/api";
import { Ticket, MapPin, Clock, TrendingUp } from "lucide-react";
import GymOwnerDashboard from "./GymOwnerDashboard.tsx";

interface Coupon {
	_id: string;
	tier: string;
	expiresAt: string;
	quantity: number;
	bundle: {
		name: string;
		price: number;
	};
}

interface Redemption {
	_id: string;
	redeemedAt: string;
	gym: {
		name: string;
		tier: string;
	};
}

const Dashboard = () => {
	const { user } = useAuth();
	const [coupons, setCoupons] = useState<Coupon[]>([]);
	const [redemptions, setRedemptions] = useState<Redemption[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!user) return;

		if (user.role === "user") {
			fetchDashboardData();
		} else {
			setLoading(false); // gymOwner should not wait
		}
	}, [user]);

	const fetchDashboardData = async () => {
		try {
			const [couponsRes, redemptionsRes] = await Promise.all([
				api.get("/coupon/myCoupons"),
				api.get("/redemption/Redemptions"),
			]);

			setCoupons(couponsRes.data.myCoupons || []);
			setRedemptions(redemptionsRes.data.redemptions || []);
		} catch (error) {
			console.error("Failed to fetch dashboard data:", error);
		} finally {
			setLoading(false);
		}
	};

	const getTierColor = (tier: string) => {
		switch (tier.toLowerCase()) {
			case "silver":
				return "from-gray-400 to-gray-600";
			case "gold":
				return "from-yellow-400 to-yellow-600";
			case "platinum":
				return "from-purple-400 to-purple-600";
			default:
				return "from-blue-400 to-blue-600";
		}
	};

	const totalCoupons = coupons.reduce(
		(sum, coupon) => sum + coupon.quantity,
		0,
	);
	const activeCoupons = coupons.filter(
		(coupon) => new Date(coupon.expiresAt) > new Date(),
	).length;

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
			</div>
		);
	}
	if (!user) return null;

	if (user.role === "gymOwner") {
		return <GymOwnerDashboard />;
	}
	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-gray-900">
						Welcome back, {user?.firstName}!
					</h1>
					<p className="text-gray-600 mt-2">
						Here's your fitness journey overview
					</p>
				</div>

				{/* Stats Cards */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
						<div className="flex items-center">
							<div className="p-2 bg-blue-100 rounded-lg">
								<Ticket className="h-6 w-6 text-blue-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">
									Total Coupons
								</p>
								<p className="text-2xl font-bold text-gray-900">
									{totalCoupons}
								</p>
							</div>
						</div>
					</div>

					<div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
						<div className="flex items-center">
							<div className="p-2 bg-green-100 rounded-lg">
								<Clock className="h-6 w-6 text-green-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">
									Active Bundles
								</p>
								<p className="text-2xl font-bold text-gray-900">
									{activeCoupons}
								</p>
							</div>
						</div>
					</div>

					<div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
						<div className="flex items-center">
							<div className="p-2 bg-purple-100 rounded-lg">
								<MapPin className="h-6 w-6 text-purple-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">
									Gym Visits
								</p>
								<p className="text-2xl font-bold text-gray-900">
									{redemptions.length}
								</p>
							</div>
						</div>
					</div>

					<div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
						<div className="flex items-center">
							<div className="p-2 bg-orange-100 rounded-lg">
								<TrendingUp className="h-6 w-6 text-orange-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm font-medium text-gray-600">
									This Month
								</p>
								<p className="text-2xl font-bold text-gray-900">
									{
										redemptions.filter(
											(r) =>
												new Date(
													r.redeemedAt,
												).getMonth() ===
												new Date().getMonth(),
										).length
									}
								</p>
							</div>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					{/* My Coupons */}
					<div className="bg-white rounded-xl shadow-sm border border-gray-100">
						<div className="p-6 border-b border-gray-100">
							<h2 className="text-xl font-bold text-gray-900">
								My Coupon Bundles
							</h2>
						</div>
						<div className="p-6">
							{coupons.length === 0 ? (
								<div className="text-center py-8">
									<Ticket className="h-12 w-12 text-gray-400 mx-auto mb-4" />
									<p className="text-gray-500">
										No coupon bundles yet
									</p>
									<p className="text-sm text-gray-400 mt-1">
										Purchase your first bundle to get
										started
									</p>
								</div>
							) : (
								<div className="space-y-4">
									{coupons.map((coupon) => (
										<div
											key={coupon._id}
											className="border border-gray-200 rounded-lg p-4"
										>
											<div className="flex items-center justify-between">
												<div className="flex items-center">
													<div
														className={`w-3 h-3 rounded-full bg-gradient-to-r ${getTierColor(coupon.tier)} mr-3`}
													></div>
													<div>
														<h3 className="font-semibold text-gray-900">
															{coupon.bundle.name}
														</h3>
														<p className="text-sm text-gray-600">
															{coupon.tier} Tier
														</p>
													</div>
												</div>
												<div className="text-right">
													<p className="font-semibold text-gray-900">
														{coupon.quantity} left
													</p>
													<p className="text-sm text-gray-600">
														Expires{" "}
														{new Date(
															coupon.expiresAt,
														).toLocaleDateString()}
													</p>
												</div>
											</div>
										</div>
									))}
								</div>
							)}
						</div>
					</div>

					{/* Recent Activity */}
					<div className="bg-white rounded-xl shadow-sm border border-gray-100">
						<div className="p-6 border-b border-gray-100">
							<h2 className="text-xl font-bold text-gray-900">
								Recent Gym Visits
							</h2>
						</div>
						<div className="p-6">
							{redemptions.length === 0 ? (
								<div className="text-center py-8">
									<MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
									<p className="text-gray-500">
										No gym visits yet
									</p>
									<p className="text-sm text-gray-400 mt-1">
										Start redeeming your coupons at partner
										gyms
									</p>
								</div>
							) : (
								<div className="space-y-4">
									{redemptions
										.slice(0, 5)
										.map((redemption) => (
											<div
												key={redemption._id}
												className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0"
											>
												<div className="flex items-center">
													<div
														className={`w-3 h-3 rounded-full bg-gradient-to-r ${getTierColor(redemption.gym.tier)} mr-3`}
													></div>
													<div>
														<h4 className="font-medium text-gray-900">
															{
																redemption.gym
																	.name
															}
														</h4>
														<p className="text-sm text-gray-600">
															{
																redemption.gym
																	.tier
															}{" "}
															Tier
														</p>
													</div>
												</div>
												<div className="text-right">
													<p className="text-sm text-gray-600">
														{new Date(
															redemption.redeemedAt,
														).toLocaleDateString()}
													</p>
												</div>
											</div>
										))}
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
