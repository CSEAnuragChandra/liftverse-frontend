import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../contexts/AuthContext";

interface Gym {
  _id: string;
  name: string;
  description?: string;
  tier: "silver" | "gold" | "platinum";
  address: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  contact?: {
    phone?: string;
    email?: string;
    website?: string;
  };
  facilities?: string[];
}

const MyGymsPage = () => {
  const { user } = useAuth();

  const [gyms, setGyms] = useState<Gym[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<any>({});
  const [saving, setSaving] = useState(false);

  /* ---------------- FETCH MY GYMS ---------------- */
  useEffect(() => {
    if (user?.role === "gymOwner") {
      fetchMyGyms();
    }
  }, [user]);

  const fetchMyGyms = async () => {
    try {
      setLoading(true);
      const res = await api.get("/gym/my");
      setGyms(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load gyms");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- EDIT ---------------- */
  const startEdit = (gym: Gym) => {
    setEditingId(gym._id);
    setForm({
      name: gym.name,
      description: gym.description || "",
      tier: gym.tier,
      address: {
        street: gym.address?.street || "",
        city: gym.address?.city || "",
        state: gym.address?.state || "",
        postalCode: gym.address?.postalCode || "",
        country: gym.address?.country || "",
      },
      contact: {
        phone: gym.contact?.phone || "",
        email: gym.contact?.email || "",
        website: gym.contact?.website || "",
      },
      facilities: (gym.facilities || []).join(", "),
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const key = name.split(".")[1];
      setForm((prev: any) => ({
        ...prev,
        address: { ...prev.address, [key]: value },
      }));
      return;
    }

    if (name.startsWith("contact.")) {
      const key = name.split(".")[1];
      setForm((prev: any) => ({
        ...prev,
        contact: { ...prev.contact, [key]: value },
      }));
      return;
    }

    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const saveUpdate = async (gymId: string) => {
    try {
      setSaving(true);
      await api.patch(`/gym/${gymId}`, {
        ...form,
        facilities: form.facilities
          .split(",")
          .map((f: string) => f.trim())
          .filter(Boolean),
      });
      setEditingId(null);
      fetchMyGyms();
    } catch {
      alert("Failed to update gym");
    } finally {
      setSaving(false);
    }
  };

  /* ---------------- UI ---------------- */
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-24 w-24 border-b-2 border-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">My Gyms</h1>
          <Link
            to="/add-gym"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Gym
          </Link>
        </div>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        {gyms.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm border text-center">
            <p className="text-gray-600">You haven’t added any gyms yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gyms.map((gym) => (
              <div
                key={gym._id}
                className="bg-white border rounded-xl p-6 shadow-sm"
              >
                <h2 className="text-xl font-semibold text-gray-900">
                  {gym.name}
                </h2>
                <p className="text-gray-600 text-sm">
                  {gym.address?.street}, {gym.address?.city}
                </p>
                <p className="text-sm mt-1 capitalize">
                  Tier: <span className="font-medium">{gym.tier}</span>
                </p>

                {editingId === gym._id ? (
                  <div className="mt-4 space-y-2">
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="input"
                      placeholder="Gym name"
                    />
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      className="input"
                      placeholder="Description"
                    />
                    <select
                      name="tier"
                      value={form.tier}
                      onChange={handleChange}
                      className="input"
                    >
                      <option value="silver">Silver</option>
                      <option value="gold">Gold</option>
                      <option value="platinum">Platinum</option>
                    </select>

                    <input
                      name="facilities"
                      value={form.facilities}
                      onChange={handleChange}
                      className="input"
                      placeholder="Facilities (comma separated)"
                    />

                    <div className="flex gap-3 mt-2">
                      <button
                        onClick={() => saveUpdate(gym._id)}
                        disabled={saving}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                      >
                        {saving ? "Saving..." : "Save"}
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-gray-200 px-4 py-2 rounded"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => startEdit(gym)}
                    className="text-blue-600 mt-3 text-sm hover:underline"
                  >
                    Edit
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyGymsPage;
