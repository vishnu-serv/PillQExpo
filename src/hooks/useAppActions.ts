import { clearAppState } from "@redux/actions/globalActions";
import {
  getMedicineReportData,
  getUserMedicines,
} from "@redux/actions/medicinesAction";
import { getUserProfile } from "@redux/actions/userAction";
import {
  setAccessToken,
  setAccessTokenAndFirstLogin,
  setFirstLogin,
  setIsAppLockEnabled,
} from "@redux/slices/authSlice";
import { updateDoseStatus } from "@redux/slices/getMedicineSlice";
import { AppDispatch, persistor } from "@redux/store";
import { useDispatch } from "react-redux";

const useAppActions = () => {
  const dispatch: AppDispatch = useDispatch();

  const globalDispatchActions = {
    dispatchClearAppState: async () => {
      try {
        await persistor.purge();
        dispatch(clearAppState());
      } catch (error) {
        console.log(
          "🚀 🚨 useAppActions.ts:28 🚨 dispatchClearAppState: 🚨 error:>",
          error
        );
      }
    },
  };

  const authDispatchActions = {
    dispatchSetAccessToken: (payload: string) =>
      dispatch(setAccessToken(payload)),

    dispatchSetFirstLogin: (payload: boolean) =>
      dispatch(setFirstLogin(payload)),

    dispatchSetAccessTokenAndFirstLogin: (payload: {
      accessToken: string;
      firstLogin: boolean;
    }) => dispatch(setAccessTokenAndFirstLogin(payload)),
    dispatchSetIsAppLockEnabled: (payload: boolean) =>
      dispatch(setIsAppLockEnabled(payload)),
  };

  const userDispatchActions = {
    dispatchFetchUserProfile: () => dispatch(getUserProfile()),
  };

  const medicineDispatchActions = {
    dispatchUpdateDoseStatus: (payload: { [key: string]: any }) =>
      dispatch(updateDoseStatus(payload)),
    dispatchFetchUserMedicines: (payload: {
      startDate: string;
      endDate: string;
    }) => dispatch(getUserMedicines(payload)),
  };

  const medicineReportDispatchActions = {
    dispatchFetchMedicineReportData: (payload: {
      startDate?: string;
      endDate?: string;
      masterMedicineIds?: string[];
    }) => dispatch(getMedicineReportData(payload)),
  };

  return {
    ...globalDispatchActions,
    ...authDispatchActions,
    ...userDispatchActions,
    ...medicineDispatchActions,
    ...medicineReportDispatchActions,
  };
};

export default useAppActions;
