import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { addMedicine } from "./slices/addMedicine";
import { registerAsGuest } from "./slices/registerAsGuest";
import { userProfileSlice } from "./slices/userSlice";
import { getMedicneSlice } from "./slices/getMedicineSlice";
import { getMedicineReport } from "./slices/getMedicineReport";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { persistStore, persistReducer } from "redux-persist";
import { authSlice } from "./slices/authSlice";
// 🔹 Combine all reducers
const rootReducer = combineReducers({
  userProfile: userProfileSlice.reducer,
  auth: authSlice.reducer,
  guestUser: registerAsGuest.reducer,
  addMedicine: addMedicine.reducer,
  getMedicine: getMedicneSlice.reducer,
  getMedicineReport: getMedicineReport.reducer,
});

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Needed to avoid warnings with redux-persist
    }),
});

// 🔹 Persistor for persisting the store
export const persistor = persistStore(store);

export default store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
