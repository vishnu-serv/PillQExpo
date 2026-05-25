import {createAsyncThunk} from '@reduxjs/toolkit';
import {getApi} from '../../apis/apis';
import BaseSettings from '@config/settings';

export const getUserProfile = createAsyncThunk(
	'user/profile',
	async (_, {rejectWithValue}) => {
		try {
			const response = await getApi({
				url: BaseSettings.endpoints.userProfile,
			});
			return response.data;
		} catch (error: any) {
			if (!error.response) {
				throw error;
			}
			return rejectWithValue(error?.response?.data);
		}
	},
);
