import { createSlice } from "@reduxjs/toolkit";
import { axiosInstance } from "../../lib/axios";
import { toast } from "react-toastify";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    user: null,
    isAuthenticated: false,
  },

  reducers: {
    // Login
    loginRequest(state) {
      state.loading = true;
    },

    loginSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    loginFailed(state) {
      state.loading = false;
    },

    // Get User
    getUserRequest(state) {
      state.loading = true;
    },

    getUserSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    getUserFailed(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },

    // Logout
    logoutRequest(state) {
      state.loading = true;
    },

    logoutSuccess(state) {
      state.loading = false;
      state.user = null;
      state.isAuthenticated = false;
    },

    logoutFailed(state) {
      state.loading = false;
    },

    // Forgot Password
    forgotPasswordRequest(state) {
      state.loading = true;
    },

    forgotPasswordSuccess(state) {
      state.loading = false;
    },

    forgotPasswordFailed(state) {
      state.loading = false;
    },

    // Reset Password
    resetPasswordRequest(state) {
      state.loading = true;
    },

    resetPasswordSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    resetPasswordFailed(state) {
      state.loading = false;
    },

    // Update Profile
    updateProfileRequest(state) {
      state.loading = true;
    },

    updateProfileSuccess(state, action) {
      state.loading = false;
      state.user = action.payload;
    },

    updateProfileFailed(state) {
      state.loading = false;
    },

    // Update Password
    updatePasswordRequest(state) {
      state.loading = true;
    },

    updatePasswordSuccess(state) {
      state.loading = false;
    },

    updatePasswordFailed(state) {
      state.loading = false;
    },

    // Reset Slice
    resetAuthSlice(state) {
      state.loading = false;
    },
  },
});

// ================= Login =================
export const login = (data) => async (dispatch) => {
  dispatch(authSlice.actions.loginRequest());

  try {
    const res = await axiosInstance.post("/auth/login", data);

    if (res.data.user.role === "Admin") {
      dispatch(authSlice.actions.loginSuccess(res.data.user));
      toast.success(res.data.message);
    } else {
      dispatch(authSlice.actions.loginFailed());
      toast.error(res.data.message);
    }
  } catch (error) {
    dispatch(authSlice.actions.loginFailed());
    toast.error(error.response?.data?.message || "Login failed.");
  }
};

// ================= Get User =================

export const getUser = () => async (dispatch) => {
  dispatch(authSlice.actions.getUserRequest());

  try {
    const res = await axiosInstance.get("/auth/me");

    dispatch(authSlice.actions.getUserSuccess(res.data.user));
  } catch (error) {
    dispatch(authSlice.actions.getUserFailed());
  }
};

// ================= Logout =================

export const logout = () => async (dispatch) => {
  dispatch(authSlice.actions.logoutRequest());

  try {
    const res = await axiosInstance.get("/auth/logout");

    dispatch(authSlice.actions.logoutSuccess());
    toast.success(res.data.message);
    dispatch(authSlice.actions.resetAuthSlice());
  } catch (error) {
    dispatch(authSlice.actions.logoutFailed());
    toast.error(error.response?.data?.message || "Logout failed.");
    dispatch(authSlice.actions.resetAuthSlice());
  }
};

// ================= Forgot Password =================

export const forgotPassword = (email) => async (dispatch) => {
  dispatch(authSlice.actions.forgotPasswordRequest());

  try {
    const res = await axiosInstance.post(
      "/auth/password/forgot?frontendUrl=http://localhost:5174",
      email,
    );

    dispatch(authSlice.actions.forgotPasswordSuccess());
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.forgotPasswordFailed());
    toast.error(
      error.response?.data?.message || "Cannot request for reset password.",
    );
  }
};

// ================= Reset Password =================

export const resetPassword = (newData, token) => async (dispatch) => {
  dispatch(authSlice.actions.resetPasswordRequest());

  try {
    const res = await axiosInstance.put(
      `/auth/password/reset/${token}`,
      newData,
    );

    dispatch(authSlice.actions.resetPasswordSuccess(res.data.user));
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.resetPasswordFailed());
    toast.error(error.response?.data?.message || "Failed to reset password.");
  }
};

// ================= Update Profile =================

export const updateAdminProfile = (data) => async (dispatch) => {
  dispatch(authSlice.actions.updateProfileRequest());

  try {
    const res = await axiosInstance.put("/auth/profile/update", data);

    dispatch(authSlice.actions.updateProfileSuccess(res.data.user));
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.updateProfileFailed());
    toast.error(error.response?.data?.message || "Failed to update profile.");
  }
};

// ================= Update Password =================

export const updateAdminPassword = (data) => async (dispatch) => {
  dispatch(authSlice.actions.updatePasswordRequest());

  try {
    const res = await axiosInstance.put("/auth/password/update", data);

    dispatch(authSlice.actions.updatePasswordSuccess());
    toast.success(res.data.message);
  } catch (error) {
    dispatch(authSlice.actions.updatePasswordFailed());
    toast.error(error.response?.data?.message || "Failed to update password.");
  }
};

// ================= Reset Slice =================

export const resetAuthSlice = () => (dispatch) => {
  dispatch(authSlice.actions.resetAuthSlice());
};

export default authSlice.reducer;
