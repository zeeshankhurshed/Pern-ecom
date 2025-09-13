import { createSlice } from "@reduxjs/toolkit";

const getStoreUserInfo = () => {
  try {
    const storeUserInfo = localStorage.getItem("userInfo");
    const expirationTime = localStorage.getItem("expirationTime");
    if (!storeUserInfo || !expirationTime) return null;

    const currenTime = new Date().getTime();
    if (currenTime > Number(expirationTime)) {
      console.log("User session expired , clearing storage");
      localStorage.removeItem("userInfo");
      localStorage.removeItem("expirationTime");
      return null;
    }
    return JSON.parse(storeUserInfo);
  } catch (error) {
    console.error("Error parsing userInfo from localStorage:", error);
    localStorage.removeItem("userInfo");
    localStorage.removeItem("expirationTime");
    return null;
  }
};

const initialState = {
  userInfo: getStoreUserInfo(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUserInfo: (state, action) => {
      state.userInfo = action.payload;
      localStorage.setItem("userInfo", JSON.stringify(action.payload));
      localStorage.setItem(
        "expirationTime",
        new Date().getTime() + 1000 * 60 * 60 * 24 * 7
      );
    },
    clearUserInfo: (state) => {
      state.userInfo = null;
      localStorage.removeItem("userInfo");
      localStorage.removeItem("expirationTime");
    },
    logout: (state) => {
      state.userInfo = null;
      localStorage.removeItem("userInfo");
    },
  },
});

export const { setUserInfo, clearUserInfo, logout } = authSlice.actions;
export default authSlice.reducer;
