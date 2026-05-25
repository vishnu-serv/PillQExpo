import React from 'react';
import {StyleSheet, View} from 'react-native';
import BaseColor from '@config/theme';
import CustomText from '@components/customText';
import {moderateScale} from '@styles/index';

interface DividerWithTextProps {
	text?: string;
	color?: string;
	containerStyle?: object;
}

export default function DividerWithText({
	text = 'or',
	color = BaseColor.text,
	containerStyle,
}: DividerWithTextProps) {
	return (
		<View style={[styles.container, containerStyle]}>
			<View style={[styles.line, {backgroundColor: color}]} />
			<CustomText style={[styles.text, {color}]}>{text}</CustomText>
			<View style={[styles.line, {backgroundColor: color}]} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		marginVertical: moderateScale(5),
	},
	line: {
		height: moderateScale(1),
		width: '25%',
	},
	text: {
		marginHorizontal: moderateScale(10),
	},
});
