import {StyleProp, Text, TextProps, TextStyle} from 'react-native';
import React from 'react';
import BaseColor from '../../config/theme';
import {moderateScale} from '../../styles';

export const fontWeightObj: {
	extraLight: string;
	light: string;
	normal: string;
	medium: string;
	semiBold: string;
	bold: string;
	extraBold: string;
	black: string;
} = {
	extraLight: 'Nunito-ExtraLight',
	light: 'Nunito-Light',
	normal: 'Nunito-Regular',
	medium: 'Nunito-Medium',
	semiBold: 'Nunito-SemiBold',
	bold: 'Nunito-Bold',
	extraBold: 'Nunito-ExtraBold',
	black: 'Nunito-Black',
} as const;

type fontWeight =
	| 'extraLight'
	| 'light'
	| 'normal'
	| 'medium'
	| 'semiBold'
	| 'bold'
	| 'extraBold';

type textAlign = 'left' | 'center' | 'right';

interface CustomTextPros extends TextProps {
	children?: React.ReactNode;
	style?: StyleProp<TextStyle>;
	fontWeight?: fontWeight;
	color?: string;
	fontSize?: number;
	textAlign?: textAlign;
	flex?: number;
}
const CustomText = ({
	children,
	style,
	fontWeight = 'normal',
	color = BaseColor.text,
	fontSize,
	textAlign = 'left',
	flex,
	...rest
}: CustomTextPros) => {
	return (
		<Text
			allowFontScaling={false} //NOTE - To Lock system Font scalling
			style={[
				{
					flex,
					color: color,
					fontFamily:
						fontWeightObj[fontWeight] ?? fontWeightObj.normal,
					fontSize: fontSize ?? moderateScale(14),
					textAlign,
				},
				...(Array.isArray(style) ? style : [style]),
			]}
			{...rest}>
			{children}
		</Text>
	);
};

export default CustomText;
