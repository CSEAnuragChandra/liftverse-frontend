import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Dumbbell, PlusCircle, Building2 } from "lucide-react";

const GymOwnerDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome, {user?.firstName}
          </h1>
          <p className="text-gray-600 mt-2">
            Manage your gyms and facilities
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Add Gym */}
          <Link
            to="/add-gym"
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center mb-4">
              <PlusCircle className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Add New Gym
            </h2>
            <p className="text-gray-600 mt-2">
              Register a new gym on LiftVerse
            </p>
          </Link>

          {/* My Gyms */}
          <Link
            to="/my-gyms"
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
          >
            <div className="flex items-center mb-4">
              <Building2 className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              My Gyms
            </h2>
            <p className="text-gray-600 mt-2">
              View and update your gyms
            </p>
          </Link>

          {/* Placeholder / Stats */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center mb-4">
              <Dumbbell className="h-8 w-8 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Coming Soon
            </h2>
            <p className="text-gray-600 mt-2">
              Analytics & performance stats
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GymOwnerDashboard;
