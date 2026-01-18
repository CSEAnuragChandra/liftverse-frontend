import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

interface AddGymForm {
  name: string;
  description: string;
  tier: "silver" | "gold" | "platinum";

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

  facilities: string; // comma-separated input
}

const AddGymPage = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState<AddGymForm>({
    name: "",
    description: "",
    tier: "silver",
    address: {
      street: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    },
    contact: {
      phone: "",
      email: "",
      website: "",
    },
    facilities: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const key = name.split(".")[1];
      setForm((prev) => ({
        ...prev,
        address: { ...prev.address, [key]: value },
      }));
      return;
    }

    if (name.startsWith("contact.")) {
      const key = name.split(".")[1];
      setForm((prev) => ({
        ...prev,
        contact: { ...prev.contact, [key]: value },
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await api.post("/gym/addgym", {
        ...form,
        facilities: form.facilities
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean),
      });

      navigate("/my-gyms");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to add gym");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow border">
        <h1 className="text-2xl font-bold mb-6">Add New Gym</h1>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* BASIC INFO */}
          <div>
            <h2 className="font-semibold mb-2">Basic Info</h2>
            <input
              name="name"
              placeholder="Gym Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded mb-2"
            />

            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          {/* TIER */}
          <div>
            <h2 className="font-semibold mb-2">Tier</h2>
            <select
              name="tier"
              value={form.tier}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            >
              <option value="silver">Silver</option>
              <option value="gold">Gold</option>
              <option value="platinum">Platinum</option>
            </select>
          </div>

          {/* ADDRESS */}
          <div>
            <h2 className="font-semibold mb-2">Address</h2>
            <input name="address.street" placeholder="Street" onChange={handleChange} className="input" />
            <input name="address.city" placeholder="City" onChange={handleChange} className="input" />
            <input name="address.state" placeholder="State" onChange={handleChange} className="input" />
            <input name="address.postalCode" placeholder="Postal Code" onChange={handleChange} className="input" />
            <input name="address.country" placeholder="Country" onChange={handleChange} className="input" />
          </div>

          {/* CONTACT */}
          <div>
            <h2 className="font-semibold mb-2">Contact</h2>
            <input name="contact.phone" placeholder="Phone" onChange={handleChange} className="input" />
            <input name="contact.email" placeholder="Email" onChange={handleChange} className="input" />
            <input name="contact.website" placeholder="Website" onChange={handleChange} className="input" />
          </div>

          {/* FACILITIES */}
          <div>
            <h2 className="font-semibold mb-2">Facilities</h2>
            <input
              name="facilities"
              placeholder="e.g. Cardio, Weights, Yoga"
              value={form.facilities}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {loading ? "Adding Gym..." : "Add Gym"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddGymPage;
