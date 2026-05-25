// apis/apis.tsx
import axios from "axios";
import store, { persistor } from "@redux/store";
import { clearAppState } from "@redux/actions/globalActions";
import BaseSettings from "@config/settings";
import { registerAbortController } from "@helpers/apiAbortController";
import NetInfo from "@react-native-community/netinfo";
// import {showToast} from '@components/customToast/ToastManager';
import Constants from "expo-constants";

const {
  BASE_API_URL: baseURL,
  MED_API_URL,
  MEDICAL_CONDITION_API,
  MEDICAL_CONDITION_SEARCH_API,
  MEDICINE_FORM_API,
} = Constants.expoConfig?.extra || {};
let isAlertShown = false;

export const checkInternetConnection = async (): Promise<boolean> => {
  const state = await NetInfo.fetch();

  if (!state.isConnected) {
    if (!isAlertShown) {
      isAlertShown = true;
      // showToast({
      // 	text: 'No Internet Connection',
      // 	duration: 3000,
      // 	type: 'error',
      // });
    }
    return false;
  }

  return true;
};

//SECTION - Api Config
const apiConfig = async (flag = false) => {
  const accessToken = store.getState().auth.accessToken;
  if (accessToken) {
    return {
      headers: {
        Authorization: `bearer ${accessToken}`,
        "Content-Type": flag ? "multipart/form-data" : "application/json",
      },
      method: "PUT,DELETE,POST,GET,OPTION",
    };
  }
  return { withCredentials: false };
};
//!SECTION

//SECTION Response Interceptor
axios.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: any) => {
    if (
      error?.response &&
      error?.response?.data?.error?.code ===
        BaseSettings.errorCodes.UNAUTHORIZED
    ) {
      console.log("Unauthorized: Invalid or expired token.");
      persistor.purge();
      store.dispatch(clearAppState());
    }
    return Promise.reject(error);
  }
);
//!SECTION

///SECTION - Get API
export const getApi = async ({
  url,
  params,
  signal,
}: {
  url: string;
  params?: any;
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  const config = await apiConfig();

  return axios.get(`${baseURL}${url}`, {
    params: params,
    signal: signal || controller.signal,
    ...config,
  });
};
//!SECTION

//SECTION - Post API
export const postApi = async ({
  url,
  data,
  flag,
  signal,
}: {
  url: string;
  data?: any;
  flag?: boolean;
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  return axios.post(`${baseURL}${url}`, data, {
    ...(await apiConfig(flag)),
    signal: signal || controller.signal,
  });
};
//!SECTION

//SECTION - Put API
export const putApi = async ({
  url,
  data,
  flag,
  signal,
}: {
  url: string;
  data?: any;
  flag?: boolean;
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  return axios.put(`${baseURL}${url}`, data, {
    ...(await apiConfig(flag)),
    signal: signal || controller.signal,
  });
};
//!SECTION

//SECTION - Delete API
export const deleteApi = async ({
  url,
  signal,
}: {
  url: string;
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  return axios.delete(`${baseURL}${url}`, {
    ...(await apiConfig()),
    signal: signal || controller.signal,
  });
};
//!SECTION

//SECTION - Medicine name search API
export const MedApi = async ({
  params,
  signal,
}: {
  params: { term: string; maxEntries: number };
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  return axios.get(MED_API_URL, {
    params,
    signal: signal || controller.signal,
  });
};
//!SECTION

//SECTION - Medical Condition API
export const MedConditionApi = async ({
  rxcui,
  signal,
}: {
  rxcui: string;
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  return axios.get(`${MEDICAL_CONDITION_API}${rxcui}&relaSource=MEDRT`, {
    signal: signal || controller.signal,
  });
};
//!SECTION

//SECTION - Medical Condition Search API
export const MedConditionsSearchApi = async ({
  params,
  signal,
}: {
  params: {
    terms: string;
    maxList: number;
  };
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  return axios.get(MEDICAL_CONDITION_SEARCH_API, {
    params,
    signal: signal || controller.signal,
  });
};
//!SECTION

//SECTION - Medicine Form API
export const MedFormApi = async ({
  rxcui,
  signal,
}: {
  rxcui: string;
  signal?: AbortSignal;
}) => {
  if (!(await checkInternetConnection())) {
    throw new Error("No Internet Connection");
  }

  const controller = new AbortController();
  registerAbortController(controller); // register it for global tracking

  return axios.get(`${MEDICINE_FORM_API}${rxcui}/related.json?tty=DF`, {
    signal: signal || controller.signal,
  });
};
//!SECTION
