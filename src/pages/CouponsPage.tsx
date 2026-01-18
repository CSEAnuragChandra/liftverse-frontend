import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Ticket, Crown, Star, Shield, Clock, DollarSign } from 'lucide-react';

interface Bundle {
  _id: string;
  name: string;
  tier: string;
  price: number;
  validity: number;
  quantity: number;
  description: string;
}

interface UserCoupon {
  _id: string;
  tier: string;
  expiresAt: string;
  quantity: number;
  bundle: {
    name: string;
    price: number;
  };
}

const CouponsPage = () => {
  const [bundles, setBundles] = useState<Bundle[]>([]);
  const [myCoupons, setMyCoupons] = useState<UserCoupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'available' | 'my-coupons'>('available');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [bundlesRes, couponsRes] = await Promise.all([
        api.get('/coupon/listcoupons'),
        api.get('/coupon/myCoupons')
      ]);
      
      setBundles(bundlesRes.data.couponlist || []);
      setMyCoupons(couponsRes.data.myCoupons || []);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (bundleId: string) => {
    setPurchasing(bundleId);
    try {
      await api.post('/coupon/buycoupon', { bundle: bundleId });
      await fetchData(); // Refresh data
    } catch (error) {
      console.error('Failed to purchase coupon:', error);
    } finally {
      setPurchasing(null);
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier.toLowerCase()) {
      case 'silver': return <Shield className="h-6 w-6" />;
      case 'gold': return <Star className="h-6 w-6" />;
      case 'platinum': return <Crown className="h-6 w-6" />;
      default: return <Ticket className="h-6 w-6" />;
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
          <h1 className="text-3xl font-bold text-gray-900">Coupon Bundles</h1>
          <p className="text-gray-600 mt-2">
            Purchase flexible gym access bundles that match your fitness goals
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('available')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'available'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Available Bundles
              </button>
              <button
                onClick={() => setActiveTab('my-coupons')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'my-coupons'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Coupons ({myCoupons.length})
              </button>
            </nav>
          </div>
        </div>

        {activeTab === 'available' ? (
          /* Available Bundles */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bundles.map((bundle) => (
              <div
                key={bundle._id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${getTierBg(bundle.tier)} hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
              >
                {/* Header */}
                <div className={`p-6 bg-gradient-to-r ${getTierColor(bundle.tier)} text-white`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {getTierIcon(bundle.tier)}
                      <div>
                        <h3 className="text-xl font-bold">{bundle.tier}</h3>
                        <p className="text-sm opacity-90">{bundle.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">₹{bundle.price}</div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Ticket className="h-4 w-4 text-gray-600 mr-1" />
                        <span className="text-sm text-gray-600">Entries</span>
                      </div>
                      <div className="text-xl font-bold text-gray-900">{bundle.quantity}</div>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-1">
                        <Clock className="h-4 w-4 text-gray-600 mr-1" />
                        <span className="text-sm text-gray-600">Validity</span>
                      </div>
                      <div className="text-xl font-bold text-gray-900">{bundle.validity} days</div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {bundle.description}
                  </p>

                  <button
                    onClick={() => handlePurchase(bundle._id)}
                    disabled={purchasing === bundle._id}
                    className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                      purchasing === bundle._id
                        ? 'bg-gray-400 cursor-not-allowed'
                        : `bg-gradient-to-r ${getTierColor(bundle.tier)} hover:opacity-90 transform hover:scale-105`
                    } text-white`}
                  >
                    {purchasing === bundle._id ? 'Purchasing...' : 'Purchase Bundle'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* My Coupons */
          <div className="space-y-6">
            {myCoupons.length === 0 ? (
              <div className="text-center py-12">
                <Ticket className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Coupons Yet</h3>
                <p className="text-gray-600 mb-6">
                  Purchase your first coupon bundle to start your fitness journey
                </p>
                <button
                  onClick={() => setActiveTab('available')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Browse Bundles
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myCoupons.map((coupon) => (
                  <div
                    key={coupon._id}
                    className={`bg-white rounded-2xl shadow-lg border-2 ${getTierBg(coupon.tier)} overflow-hidden`}
                  >
                    <div className={`p-4 bg-gradient-to-r ${getTierColor(coupon.tier)} text-white`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {getTierIcon(coupon.tier)}
                          <div>
                            <h3 className="font-bold">{coupon.tier}</h3>
                            <p className="text-sm opacity-90">{coupon.bundle.name}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">{coupon.quantity}</div>
                          <div className="text-xs opacity-90">remaining</div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>Expires on:</span>
                        <span className="font-medium">
                          {new Date(coupon.expiresAt).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Status:</span>
                          <span className={`font-medium ${
                            new Date(coupon.expiresAt) > new Date()
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}>
                            {new Date(coupon.expiresAt) > new Date() ? 'Active' : 'Expired'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CouponsPage;