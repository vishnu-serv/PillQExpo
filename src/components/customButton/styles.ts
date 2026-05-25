import {StyleSheet} from 'react-native';
import {moderateScale} from '../../styles';

export default StyleSheet.create({
	main: {
		borderRadius: 50,
		justifyContent: 'center',
		alignItems: 'center',
		padding: moderateScale(10),
		gap: moderateScale(10),
	},
	imageContainer: {
		width: moderateScale(50),
		height: moderateScale(25),
	},
});
