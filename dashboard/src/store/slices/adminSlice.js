import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { axiosInstance } from "../../lib/axios";

export const adminSlice = createSlice({
  name: "admin",
  initialState: {
    loading: false,
    totalUsers: 0,
    users: [],
    totalRevenueAllTime: 0,
    todayRevenue: 0,
    yesterdayRevenue: 0,
    totalUsersCount: 0,
    monthlySales: [],
    orderStatusCounts: {},
    topSellingProducts: [],
    lowStockProducts: 0,
    revenueGrowth: "",
    newUsersThisMonth: 0,
    currentMonthSales: 0,
  },
  reducers: {
    getAllUsersRequest(state) {
      state.loading = true;
    },
    getAllUsersSuccess(state, action) {
      state.loading = false;
      state.users = action.payload.users;
      state.totalUsers = action.payload.totalUsers;
    },
    getAllUsersFailed(state) {
      state.loading = false;
    },

    deleteUsersRequest(state) {
      state.loading = true;
    },
    deleteUsersSuccess(state, action) {
      state.loading = false;
      state.users = state.users.filter((user) => user.id !== action.payload);
      state.totalUsers = Math.max(0, state.totalUsers - 1);
      state.totalUsersCount = Math.max(0, state.totalUsersCount - 1);
    },
    deleteUsersFailed(state) {
      state.loading = false;
    },
    getstatsRequest(state) {
      state.loading = true;
    },
    getstatsSuccess(state, action) {
      state.loading = false;
      state.totalRevenueAllTime = action.payload.totalRevenueAllTime;
      state.todayRevenue = action.payload.todayRevenue;
      state.yesterdayRevenue = action.payload.yesterdayRevenue;
      state.totalUsersCount = action.payload.totalUsersCount;
      state.monthlySales = action.payload.monthlySales;
      state.orderStatusCounts = action.payload.orderStatusCounts;
      state.topSellingProducts = action.payload.topSellingProducts;
      state.lowStockProducts = action.payload.lowStockProducts?.length;
      state.revenueGrowth = action.payload.revenueGrowth;
      state.newUsersThisMonth = action.payload.newUsersThisMonth;
      state.currentMonthSales = action.payload.currentMonthSales;
    },
    getstatsFailed(state) {
      state.loading = false;
    },
  },
});

export const fetchAllUser = (page) => async (dispatch) => {
  dispatch(adminSlice.actions.getAllUsersRequest());
  await axiosInstance
    .get(`/admin/getallusers?page=${page || 1}`)
    .then((res) => {
      dispatch(adminSlice.actions.getAllUsersSuccess(res.data));
    })
    .catch((error) => {
      dispatch(adminSlice.actions.getAllUsersFailed());
    });
};

export const deleteUser = (id, page) => async (dispatch, getState) => {
  dispatch(adminSlice.actions.deleteUsersRequest());
  await axiosInstance
    .delete(`/admin/delete/${id}`)
    .then((res) => {
      dispatch(adminSlice.actions.deleteUsersSuccess(id));
      toast.success(res.data.message || "user deleted successfully");
      const state = getState();
      const updatedTotal = state.admin.totalUsers;
      const updateMaxPage = Math.ceil(updatedTotal / 10) || 1;

      const validpage = Math.min(page, updateMaxPage);
      dispatch(fetchAllUser(validpage));
    })
    .catch((error) => {
      dispatch(adminSlice.actions.getAllUsersFailed());
      toast.error(error?.response?.data?.message || "something went wrong");
    });
};

export const getDashboardStats = () => async (dispatch) => {
  dispatch(adminSlice.actions.getstatsRequest());
  await axiosInstance
  .get(`/admin/fetch/dashboard-stats`)
  .then((res) => {
    dispatch(adminSlice.actions.getstatsSuccess(res.data));
    })
    .catch((error) => {
      dispatch(adminSlice.actions.getstatsFailed());
    });
}

export default adminSlice.reducer;
