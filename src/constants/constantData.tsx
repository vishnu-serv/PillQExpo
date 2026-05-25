import moment from "moment";

export const APPLOCK_SERVICE = "com.pillq.applock";

export const DATE_FORMAT = "YYYY-MM-DD";
export const TIME_FORMAT = "hh:mm A";

export const currentDate = moment();
export const nextDate = currentDate?.clone()?.add(1, "day");
export const priviousDate = currentDate?.clone()?.add(-1, "day");

export const genderOptions = [
  {
    label: "Male",
    value: "MALE",
    icon: "Male",
  },
  {
    label: "Female",
    value: "FEMALE",
    icon: "Female",
  },
  {
    label: "Non-Binary",
    value: "NON_BINARY",
    icon: "NonBinary",
  },
  {
    label: "Other",
    value: "OTHER",
    icon: "VerticalDots",
  },
];

export const appUsageOptions = [
  { label: "Get medication reminder", value: "GET_MEDICATION_REMINDER" },
  {
    label: "Track whether I took my meds",
    value: "TRACK_WHETHER_I_TOOK_MY_MEDS",
  },
  { label: "Keep a list of my meds", value: "KEEP_A_LIST_OF_MY_MEDS" },
  {
    label: "Remember when it's time to refill",
    value: "REMEMBER_WHEN_ITS_TIME_TO_REFILL",
  },
  // {label: 'Check for drug interaction', value: 'CHECK_FOR_DRUG_INTERACTION'},
  // {label: 'Track side effect/symptoms', value: 'TRACK_SIDE_EFFECT_SYMPTOMS'},
  // {label: 'Track measurements', value: 'TRACK_MEASUREMENTS'},
];

export const notificationActionsType = {
  DOSE_NOTIFICATION: "doseNotification",
  UPDATE_STOCK: "updateStock",
} as const;
