import {clearAppState} from '@redux/actions/globalActions';
import {getMedicineReportData} from '@redux/actions/medicinesAction';
import {createSlice} from '@reduxjs/toolkit';

const initialState = {
	data: [],
	isLoading: true,
	error: null,
};

export const getMedicineReport = createSlice({
	name: 'getMedicineReport',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder.addCase(getMedicineReportData.pending, state => {
			state.isLoading = true;
			state.error = null;
		});
		builder.addCase(
			getMedicineReportData.fulfilled,
			(state: any, action: any) => {
				state.isLoading = false;
				state.data = action.payload;
			},
		);
		builder.addCase(
			getMedicineReportData.rejected,
			(state, action: any) => {
				state.isLoading = false;
				state.error = action.payload;
			},
		);
		//NOTE - Clear slices data with common action
		builder.addCase(clearAppState, () => initialState);
	},
});

export default getMedicineReport.reducer;
