import {StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import React from 'react';
import CustomModalSheet, {ModalSheetType} from '@components/customModalSheet';
import CustomText from '@components/customText';
import CustomButton from '@components/customButton';
import {moderateScale} from '@styles/index';
import BaseColor from '@config/theme';

interface AlertProps {
	visible: boolean;
	title: string;
	message?: string;
	okButton?: {
		text?: string;
		onPress?: () => void;
		containerStyle?: ViewStyle;
		textStyle?: TextStyle;
	};
	cancelButton?: {
		text: string;
		onPress: () => void;
		containerStyle?: ViewStyle;
		textStyle?: TextStyle;
	};
	onClose: () => void;
	closeOnPressMask?: boolean;
	contentAlignment?: 'left' | 'center' | 'right';
	hideCancelButton?: boolean;
	okBtnLoading?: boolean;
}
const AlertModal = ({
	visible,
	title,
	message,
	okButton,
	cancelButton,
	onClose,
	closeOnPressMask = false,
	contentAlignment = 'center',
	hideCancelButton = false,
	okBtnLoading,
}: AlertProps) => {
	return (
		<CustomModalSheet
			type={ModalSheetType.Modal}
			visible={visible}
			closeOnPressMask={closeOnPressMask}
			onRequestClose={onClose}>
			<View style={styles.content}>
				<CustomText
					color={BaseColor.text}
					fontWeight="bold"
					fontSize={moderateScale(20)}
					textAlign={contentAlignment}
					numberOfLines={2}>
					{title}
				</CustomText>
				{message && (
					<CustomText
						color={BaseColor.textLight}
						fontWeight="semiBold"
						fontSize={moderateScale(16)}
						textAlign={contentAlignment}>
						{message}
					</CustomText>
				)}
			</View>

			<View style={styles.buttonContainer}>
				{!hideCancelButton && (
					<CustomButton
						type="secondary"
						title={cancelButton?.text ?? 'Cancel'}
						onPress={() => {
							cancelButton?.onPress
								? cancelButton?.onPress()
								: onClose();
						}}
						containerStyle={[
							styles.cancelButton,
							cancelButton?.containerStyle ?? {},
						]}
						textStyle={cancelButton?.textStyle}
					/>
				)}
				<CustomButton
					loading={okBtnLoading}
					title={okButton?.text ?? 'Ok'}
					onPress={() => {
						okButton?.onPress ? okButton?.onPress() : onClose();
					}}
					containerStyle={[
						styles.okButton,
						okButton?.containerStyle ?? {},
					]}
					textStyle={okButton?.textStyle}
				/>
			</View>
		</CustomModalSheet>
	);
};

export default AlertModal;

const styles = StyleSheet.create({
	content: {
		rowGap: moderateScale(4),
	},
	cancelButton: {flex: 1, padding: moderateScale(8)},
	okButton: {flex: 1, padding: moderateScale(8)},
	buttonContainer: {
		flexDirection: 'row',
		justifyContent: 'center',
		gap: moderateScale(8),
		marginTop: moderateScale(16),
	},
});
