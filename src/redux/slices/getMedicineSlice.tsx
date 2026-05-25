import {createSlice} from '@reduxjs/toolkit';
import {getUserMedicines} from '../actions/medicinesAction';
import {clearAppState} from '@redux/actions/globalActions';
import moment from 'moment';

const initialState: any = {
	data: [],
	isLoading: true,
	error: null,
	lastDataFetchDate: null,
};

export const getMedicneSlice = createSlice({
	name: 'getMedicine',
	initialState,
	reducers: {
		updateDoseStatus: (state, action) => {
			const {date, dose} = action.payload;

			const day = state.data.find(
				(d: any) => moment(d.date).format('YYYY-MM-DD') === date,
			);

			if (!day) return;

			for (const slot of day.timeSlots) {
				const doseIndex = slot.data.findIndex(
					(d: any) => d.id === dose.id,
				);
				if (doseIndex !== -1) {
					slot.data[doseIndex] = {
						...slot.data[doseIndex],
						...dose, // replace with new dose from API
					};
					break;
				}
			}
		},
	},
	extraReducers: builder => {
		builder.addCase(getUserMedicines.pending, state => {
			state.isLoading = true;
			state.error = null;
		});
		builder.addCase(
			getUserMedicines.fulfilled,
			(state: any, action: any) => {
				state.isLoading = false;
				state.data = action?.payload?.data;
				state.lastDataFetchDate = action?.payload?.lastDataFetchDate;
				state.error = null;
			},
		);
		builder.addCase(getUserMedicines.rejected, (state, action: any) => {
			state.isLoading = false;
			state.error = action.payload;
		});

		//NOTE - Clear slices data with common action
		builder.addCase(clearAppState, () => initialState);
	},
});

export const {updateDoseStatus} = getMedicneSlice.actions;
