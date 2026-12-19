
import { useState, useEffect } from "react";
import axios from "axios";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    bio: "",
    avatar: "",
    isPublic: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch profile data
  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    axios
      .get("/api/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setProfile({
          name: res.data.name || "",
          bio: res.data.bio || "",
          avatar: res.data.avatar || "",
          isPublic: res.data.isPublic ?? true,
        });
      })
      .catch((err) => {
        console.error("Fetch profile error:", err.response?.data || err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = () => {
        setProfile((prev) => ({
          ...prev,
          avatar: reader.result,
        }));
      };

      reader.readAsDataURL(file);
    }
  };

  // Update profile
  const handleSave = async () => {
    try {
      setSaving(true);

      const token = localStorage.getItem("accessToken");

      await axios.put(
        "/api/auth/profile",
        profile,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Profile updated successfully!");
    } catch (err) {
      console.error(
        "Update profile error:",
        err.response?.data || err
      );

      alert(
        err.response?.data?.message || "Error updating profile"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-center mt-20">Loading profile...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-20 bg-white p-8 shadow-lg rounded-2xl">
      <h2 className="text-3xl font-bold mb-6 text-center">
        My Profile
      </h2>

      {/* Profile Photo */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-500 mb-4">
          <img
            src={profile.avatar || "https://via.placeholder.com/150"}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        <label className="cursor-pointer text-indigo-600 hover:underline">
          Change Profile Photo
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />
        </label>
      </div>

      {/* Profile Form */}
      <div className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) =>
              setProfile({ ...profile, name: e.target.value })
            }
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Bio</label>
          <textarea
            value={profile.bio}
            onChange={(e) =>
              setProfile({ ...profile, bio: e.target.value })
            }
            maxLength={300}
            placeholder="Tell us about yourself"
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={profile.isPublic}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  isPublic: e.target.checked,
                })
              }
            />
            Make my profile public
          </label>
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-6 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}

export default Profile;
