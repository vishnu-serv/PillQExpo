import { createAction } from "@reduxjs/toolkit";

//NOTE - Common Acction accross slices to reset all slices data with just one action
export const clearAppState = createAction("RESET_APP");
