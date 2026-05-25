import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { clearAppState } from "@redux/actions/globalActions";
type AuthState = {
  accessToken: string | null;
  firstLogin: boolean;
  isAppLockEnabled: boolean;
};

const initialState: AuthState = {
  accessToken: null,
  firstLogin: false,
  isAppLockEnabled: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },
    setFirstLogin: (state, action: PayloadAction<boolean>) => {
      state.firstLogin = action.payload;
    },
    setAccessTokenAndFirstLogin: (
      state,
      action: PayloadAction<{ accessToken: string; firstLogin: boolean }>
    ) => {
      state.accessToken = action.payload.accessToken;
      state.firstLogin = action.payload.firstLogin;
    },
    setIsAppLockEnabled: (state, action: PayloadAction<boolean>) => {
      state.isAppLockEnabled = action.payload;
    },
  },
  extraReducers: (builder) => {
    //NOTE - Clear slices data with common action
    builder.addCase(clearAppState, () => initialState);
  },
});

export const {
  setAccessToken,
  setFirstLogin,
  setAccessTokenAndFirstLogin,
  setIsAppLockEnabled,
} = authSlice.actions;
