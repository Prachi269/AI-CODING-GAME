import React from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>

      {user ? (
        <div className="bg-white p-6 rounded-lg shadow max-w-md">
          <p className="mb-2">
            <span className="font-semibold">Name:</span> {user.name || "User"}
          </p>
          <p className="mb-2">
            <span className="font-semibold">Email:</span> {user.email}
          </p>
          <p className="mb-2">
            <span className="font-semibold">Total XP:</span> 0
          </p>
        </div>
      ) : (
        <p>Please login to see your profile.</p>
      )}
    </div>
  );
};

export default Profile;
