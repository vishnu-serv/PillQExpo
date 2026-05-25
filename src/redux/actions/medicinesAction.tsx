// /api/medicine

import {createAsyncThunk} from '@reduxjs/toolkit';
import {getApi} from '../../apis/apis';
import moment from 'moment';
import {DATE_FORMAT} from '@constants/constantData';

export const getUserMedicines = createAsyncThunk(
	'user/medicines',
	async (
		{
			startDate,
			endDate,
		}: {
			startDate: string;
			endDate: string;
		},
		{rejectWithValue},
	) => {
		try {
			const response = await getApi({
				url: `/medicine?startDate=${moment(
					startDate,
				).toISOString()}&endDate=${moment(endDate).toISOString()}`,
			});

			const apiData: {date: string; timeSlots: []}[] =
				response?.data?.data;
			const medicineArray: {date: string; timeSlots: []}[] = [];

			let currentDate = startDate;

			while (currentDate <= endDate) {
				const existingDate = apiData.find(
					(item: {date: string; timeSlots: []}) =>
						moment(item.date).format(DATE_FORMAT) === currentDate,
				);

				medicineArray.push(
					existingDate ?? {date: currentDate, timeSlots: []},
				);

				currentDate = moment(currentDate)
					.add(1, 'days')
					.format(DATE_FORMAT);
			}
			return {
				data: medicineArray,
				lastDataFetchDate: moment().format(DATE_FORMAT),
			};
		} catch (error: any) {
			if (!error.response) {
				throw error;
			}
			return rejectWithValue(error?.response?.data);
		}
	},
);

export const getMedicineReportData = createAsyncThunk(
	'user/reports',
	async (
		{
			startDate,
			endDate,
			masterMedicineIds = [],
		}: {
			startDate?: string;
			endDate?: string;
			masterMedicineIds?: string[];
		},
		{rejectWithValue},
	) => {
		try {
			let queryParams: string[] = [];
			//Append start and end dates if provided
			if (startDate && endDate) {
				queryParams.push(
					`startDate=${moment(startDate).toISOString()}`,
					`endDate=${moment(endDate).toISOString()}`,
				);
			}

			//Append medicine IDs if provided
			if (masterMedicineIds?.length > 0) {
				masterMedicineIds.forEach(id => {
					queryParams.push(`masterMedicineIds=${id}`);
				});
			}

			const queryString =
				queryParams.length > 0 ? `?${queryParams.join('&')}` : '';

			const response = await getApi({url: `/reports${queryString}`});

			const formattedData = response?.data?.data?.map((item: any) => {
				return {
					title: item?.date,
					data: item?.timeSlots?.flatMap((data: any) => {
						return data?.data;
					}),
				};
			});
			return formattedData;
		} catch (error: any) {
			if (!error.response) {
				throw error;
			}
			return rejectWithValue(error?.response?.data);
		}
	},
);
