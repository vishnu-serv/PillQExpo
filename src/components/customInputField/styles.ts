import {fontWeightObj} from '@components/customText';
import BaseColor from '@config/theme';
import {moderateScale, verticalScale} from '@styles/index';
import {StyleSheet} from 'react-native';

const multilineHeight = moderateScale(200);
const minHeight = moderateScale(40);

export default StyleSheet.create({
	container: {
		width: '100%',
		marginBottom: verticalScale(8),
	},
	labelContainer: {
		flexDirection: 'row',
	},
	label: {
		marginBottom: moderateScale(5),
	},
	leftIcon: {
		marginRight: moderateScale(5),
	},
	rightIcon: {
		marginLeft: moderateScale(5),
	},
	InputContainer: {
		borderWidth: 1,
		padding: moderateScale(10),
		borderRadius: moderateScale(5),
		flexDirection: 'row',
		alignItems: 'center',
	},
	textInput: {
		flex: 1,
		margin: 0,
		padding: 0,
		fontSize: moderateScale(14),
		fontFamily: fontWeightObj.medium,
		color: BaseColor.text,
	},
	error: {
		marginTop: moderateScale(5),
	},
});

export const getInputStyles = ({
	isError,
	disabled,
	multiline,
	isFocused,
	readOnly,
}: {
	isError: boolean;
	disabled: boolean;
	multiline: boolean;
	isFocused: boolean;
	readOnly: boolean;
}) => {
	const focusedColor = isFocused ? BaseColor.primary : BaseColor.text;
	const borderColor = isError ? BaseColor.error : focusedColor;
	return StyleSheet.create({
		container: {
			opacity: disabled ? 0.5 : 1,
		},
		InputContainer: {
			minHeight: multiline ? multilineHeight : minHeight,
			borderColor: readOnly
				? BaseColor.disabledInputBackground
				: borderColor,
			backgroundColor: readOnly
				? BaseColor.disabledInputBackground
				: BaseColor.transparent,
		},
		textInput: {
			height: multiline ? multilineHeight : undefined,
			textAlignVertical: multiline ? 'top' : 'center',
		},
	});
};
