import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { MapPin, Phone, Mail, Globe, Star, Shield, Crown } from 'lucide-react';

interface Gym {
  _id: string;
  name: string;
  description: string;
  tier: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  contact: {
    phone: string;
    email: string;
    website: string;
  };
  facilities: string[];
  couponsRedeemedCount: number;
  isActive: boolean;
}

const GymsPage = () => {
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string>('all');

  useEffect(() => {
    fetchGyms();
  }, []);

  const fetchGyms = async () => {
    try {
      const response = await api.get('/gym');
      setGyms(response.data || []);
    } catch (error) {
      console.error('Failed to fetch gyms:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier.toLowerCase()) {
      case 'silver': return <Shield className="h-5 w-5" />;
      case 'gold': return <Star className="h-5 w-5" />;
      case 'platinum': return <Crown className="h-5 w-5" />;
      default: return <MapPin className="h-5 w-5" />;
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier.toLowerCase()) {
      case 'silver': return 'from-gray-400 to-gray-600';
      case 'gold': return 'from-yellow-400 to-yellow-600';
      case 'platinum': return 'from-purple-400 to-purple-600';
      default: return 'from-blue-400 to-blue-600';
    }
  };

  const getTierBg = (tier: string) => {
    switch (tier.toLowerCase()) {
      case 'silver': return 'bg-gray-50 border-gray-200';
      case 'gold': return 'bg-yellow-50 border-yellow-200';
      case 'platinum': return 'bg-purple-50 border-purple-200';
      default: return 'bg-blue-50 border-blue-200';
    }
  };

  const filteredGyms = selectedTier === 'all' 
    ? gyms.filter(gym => gym.isActive)
    : gyms.filter(gym => gym.isActive && gym.tier.toLowerCase() === selectedTier);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Partner Gyms</h1>
          <p className="text-gray-600 mt-2">
            Discover premium fitness facilities across all tiers
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {['all', 'silver', 'gold', 'platinum'].map((tier) => (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                    selectedTier === tier
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tier === 'all' ? 'All Gyms' : `${tier} Tier`}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Gyms Grid */}
        {filteredGyms.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Gyms Found</h3>
            <p className="text-gray-600">
              {selectedTier === 'all' 
                ? 'No gyms are currently available.' 
                : `No ${selectedTier} tier gyms are currently available.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGyms.map((gym) => (
              <div
                key={gym._id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${getTierBg(gym.tier)} hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
              >
                {/* Header */}
                <div className={`p-6 bg-gradient-to-r ${getTierColor(gym.tier)} text-white`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getTierIcon(gym.tier)}
                      <div>
                        <h3 className="text-xl font-bold">{gym.name}</h3>
                        <p className="text-sm opacity-90 capitalize">{gym.tier} Tier</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {gym.description && (
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {gym.description}
                    </p>
                  )}

                  {/* Address */}
                  {gym.address && (
                    <div className="mb-4">
                      <div className="flex items-start space-x-2">
                        <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-gray-600">
                          {[
                            gym.address.street,
                            gym.address.city,
                            gym.address.state,
                            gym.address.postalCode
                          ].filter(Boolean).join(', ')}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Contact Info */}
                  <div className="space-y-2 mb-4">
                    {gym.contact?.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{gym.contact.phone}</span>
                      </div>
                    )}
                    {gym.contact?.email && (
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-gray-500" />
                        <span className="text-sm text-gray-600">{gym.contact.email}</span>
                      </div>
                    )}
                    {gym.contact?.website && (
                      <div className="flex items-center space-x-2">
                        <Globe className="h-4 w-4 text-gray-500" />
                        <a 
                          href={gym.contact.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-800"
                        >
                          Visit Website
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Facilities */}
                  {gym.facilities && gym.facilities.length > 0 && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Facilities:</h4>
                      <div className="flex flex-wrap gap-1">
                        {gym.facilities.slice(0, 3).map((facility, index) => (
                          <span
                            key={index}
                            className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                          >
                            {facility}
                          </span>
                        ))}
                        {gym.facilities.length > 3 && (
                          <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                            +{gym.facilities.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Stats */}
                  <div className="pt-4 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">
                        {gym.couponsRedeemedCount}
                      </div>
                      <div className="text-xs text-gray-600">Total Visits</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GymsPage;