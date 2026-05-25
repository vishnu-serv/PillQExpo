import {Dimensions, Platform} from 'react-native';

const devMode = __DEV__;

const BaseSettings = {
	projectName: 'PillQ',
	packageName: 'com.pillq',
	ScreenWidth: Dimensions.get('screen').width,
	ScreenHeight: Dimensions.get('screen').height,
	isIOS: Platform.OS === 'ios',
	devMode,
	privacyPolicyUrl: 'https://www.pillq.com/privacy-policy',
	termsAndConditionsUrl: 'https://www.pillq.com/terms-and-conditions',
	supportEmail: 'support@pillq.com',
	pillqHelpUrl: 'https://www.pillq.com/help',

	regex: {
		email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|in|net|org|edu|gov|co|io|me|dev|ai|info|app|tech)$/,
		pwd_Regex: /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,30}$/,
		onlyDigits: /^\d+$/,
	},

	endpoints: {
		//Auth endpoints
		register: '/auth/register',
		login: '/auth/login',
		logout: '/auth/logout',
		registerAsGuest: '/auth/register-as-guest',
		forgotPassword: '/auth/forgot-password',
		resetPassword: '/auth/reset-password',
		resendOtp: '/auth/resend-otp',
		registerOtpVerification: '/auth/registration-otp-verification',
		resetPasswordOtpVerification: '/auth/reset-password-otp-verification',
		onboardGuestUser: '/auth/onboard-guest-user',

		//User endpoints
		updateUser: '/user/update-user',
		userProfile: '/user/profile',
		updateFirebaseToken: '/user/update-firebase-token',
		changePassword: '/user/change-password',
		appUsageUpdate: '/user/update-app-usage',
		deleteUserAccount: '/user/delete-account',

		//Dose endpoints
		dose: '/dose/',
		singleDose: '/dose/single-dose',

		//medicines endpoints
		createMedicine: '/medicine/create',
		medicine: '/medicine',
		medicineOptions: '/medicine/medicine-options?search=',
		userMedicineDetail: '/medicine/userMedicine-details/',
		updateRefilleStock: '/medicine/refill',
		addDose: '/medicine/create-dose',

		//Reports endpoints
		reports: '/reports',

		//Medication endpoints
		medicationList: '/medicine/userMedicines',
	},

	errorCodes: {
		UNAUTHORIZED: 1100,
		USER_NOT_FOUND: 1401,
		ACCOUNT_NOT_VERIFIED: 1403,
		INVALID_USERMEDICINE_ID: 1605,
	},
};

export default BaseSettings;
