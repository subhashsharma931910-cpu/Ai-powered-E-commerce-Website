import React, { useState } from "react";
import avatar from "../assets/avatar.jpg";
import Header from "./Header";
import { useDispatch } from "react-redux";
import { updateAdminPassword, updateAdminProfile } from "../store/slices/authSlice";
import { useSelector } from "react-redux";

const Profile = () => {
  const { user, loading } = useSelector
    ((state) => state.auth)
  const [editData, SeteditData] = useState({
    name: user?.name || "",
    email: user?.email || ""
  })

  const [avatar, setAvatar] = useState(null);
  const [updatingSection, setUpdatingSection] = useState('')


  const [passwordData, setpasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: ""
  })

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    setAvatar(file);
  };

  const handleProfileChange = (e) => {
    SeteditData({ ...editData, [e.target.name]: e.target.value });
  }
  const handlePasswordChange = (e) => {
    setpasswordData({ ...passwordData, [e.target.name]: e.target.value });
  }

  const dispatch = useDispatch();

  const updateProfile = () => {
    const formDate = new FormData();
    formDate.append("name", editData.name);
    formDate.append("email", editData.email);
    if (avatar) formDate.append("avatar", avatar);
    setUpdatingSection('Profile')
    dispatch(updateAdminProfile(formDate));
  };

  const updatePassword = () => {
    const formData = new FormData()
    formDate.append("currentPassword", passwordData.currentPassword)
    formDate.append("newPassword", passwordData.newPassword)
    formDate.append("confirmNewPassword", passwordData.confirmNewPassword)
    setUpdatingSection("Password")
    dispatch(updateAdminPassword(passwordData));
  }

  return <>
    <main className="p-[10px] pl-[10px] md:pl-[17rem] w-full">
      {/* hearder */}
      <div className="flex-1 md:p-6 mb:pb-0">
        <Header />
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-sm text-gray-600 mb-6">Manage Your Profile</p>
      </div>

      {/* Content */}
      <div className="max-w-4xl md:px-4 py-8">
        {/* PROFILE CARD */}
        <div className="bg-white shadow-md rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 mb-10">
          <img src={user && user?.avatar?.url || avatar} alt={user?.name || avatar} className="w-32 h-32 rounded-full object-cover border" loading="lazy" />
          <div>
            <p className="text-xl font-medium">Name: {user.name}</p>
            <p className="text-md text-gray-600">Email: {user.email}</p>
            <p className="text-sm text-blue-500">Role: {user.role}</p>
          </div>
        </div>

        {/* UPDATE PROFILE SECTION */}
        <div className="bg-gray-100 p-6 rounded-2xl shadow-md mb-10">
          <h3 className="text-xl font-semibold mb-4">Update Profile</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              value={editData.name}
              onChange={handleProfileChange}
              className="p-2 border rounded-md"
              placeholder="Your Name"
            />
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleProfileChange}
              className="p-2 border rounded-md"
              placeholder="Your Email"
            />
            <input
              type="file"
              name="avatar"
              onChange={handleAvatarChange}
              className="p-2 border rounded-md col-span-span-2"
            />
          </div>

          <button
            onClick={updateProfile}
            disabled={loading}
            className="flex justify-center items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 mt-4 transition-all"
          >
            {loading && updatingSection === "Profile" ? (
              <>
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Updating  Profile...</span>
              </>
            ) : (
              "Update Profile"
            )}
          </button>
        </div>

        {/* UPDATE PASSWORD SECTION  */}
        <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
          <h3 className="text-xl font-semibold mb-4"> Update Password</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              placeholder="Current Password"
              className="p-2 border rounded-md"
            />
            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              placeholder="New Password"
              className="p-2 border rounded-md"
            />
            <input
              type="password"
              name="confirmNewPassword"
              value={passwordData.confirmNewPassword}
              onChange={handlePasswordChange}
              placeholder="confirm New Password"
              className="p-2 border rounded-md"
            />
          </div>
          <button
            onClick={updatePassword}
            disabled={loading}
            className="flex justify-center items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 mt-4 transition-all"
          >
            {loading && updatingSection === "Password" ? (
              <>
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Updating  Password...</span>
              </>
            ) : (
              "Update password"
            )}
          </button>
        </div>
      </div>
    </main>
  </>;
};

export default Profile;
