import {createSlice} from '@reduxjs/toolkit';
import {getUserProfile} from '../actions/userAction';
import {clearAppState} from '@redux/actions/globalActions';

const initialState: any = {
	data: null,
	isLoading: true,
	error: null,
};

export const userProfileSlice = createSlice({
	name: 'userProfile',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder.addCase(getUserProfile.pending, state => {
			state.isLoading = true;
			state.error = null;
		});
		builder.addCase(getUserProfile.fulfilled, (state: any, action: any) => {
			state.isLoading = false;
			state.data = action?.payload?.data;
			state.error = null;
		});
		builder.addCase(getUserProfile.rejected, (state, action: any) => {
			state.isLoading = false;
			state.error = action.payload;
		});
		//NOTE - Clear slices data with common action
		builder.addCase(clearAppState, () => initialState);
	},
});
