import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [state, setState] = useState("profile");

  const [passwordForm, setPasswordForm] = useState({
    old_password: "",
    new_password: "",
  });

  const changePassword = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/api/chnage-password",
        {
          old_password: passwordForm.old_password,
          new_password: passwordForm.new_password,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Password changed successfully!");
      setPasswordForm({ old_password: "", new_password: "" });
      setState("profile");
    } catch (error) {
      console.log("Password change error:", error);
      alert("Error changing password");
    }
  };

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get("http://127.0.0.1:8000/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch (error) {
        console.log("Profile fetch error:", error);
      }
    };

    fetchUserProfile();
  }, []);

  if (!user) return <h3 className="text-center mt-10">Loading...</h3>;

  return (
    <div className="flex justify-center mt-10">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">

        {state === "profile" && (
          <>
            <h3 className="text-2xl font-bold text-center mb-6">User Profile</h3>

            <p className="text-lg"><strong>Name:</strong> {user.name}</p>
            <p className="text-lg mt-2"><strong>Email:</strong> {user.email}</p>

            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mt-6"
              onClick={() => setState("change")}
            >
              Change Password
            </button>
          </>
        )}

        {state === "change" && (
          <>
            <h3 className="text-2xl font-bold text-center mb-6">Change Password</h3>

            <div className="mb-4">
              <label className="block mb-1 text-gray-700">Old Password</label>
              <input
                type="password"
                className="w-full border rounded-lg p-2"
                value={passwordForm.old_password}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, old_password: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label className="block mb-1 text-gray-700">New Password</label>
              <input
                type="password"
                className="w-full border rounded-lg p-2"
                value={passwordForm.new_password}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, new_password: e.target.value })
                }
              />
            </div>

            <button
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
              onClick={changePassword}
            >
              Update Password
            </button>

            <button
              className="w-full bg-gray-400 hover:bg-gray-500 text-white py-2 rounded-lg mt-4"
              onClick={() => setState("profile")}
            >
              Back to Profile
            </button>
          </>
        )}

      </div>
    </div>
  );
};

export default Profile;
