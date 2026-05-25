import {
	View,
	Pressable,
	ViewStyle,
	TextStyle,
	ActivityIndicator,
	PressableProps,
} from 'react-native';
import React, {ReactNode} from 'react';
import CustomText from '../customText';
import styles from './styles';
import BaseColor from '../../config/theme';
import CustomImage from '../customImage';
import {imagePaths} from '../../constants/imagePath';
import {moderateScale} from '@styles/index';

interface ContentProps {
	type?: 'primary' | 'secondary';
	variant?: 'button' | 'icon';
	loading?: boolean;
	title?: string;
	icon?: ReactNode;
	textStyle?: TextStyle | TextStyle[];
}

interface CustomButtonProps extends ContentProps {
	revertIcon?: boolean;
	disabled?: boolean;
	containerStyle?: ViewStyle | ViewStyle[];
	onPress: () => void;
	hitSlop?: PressableProps['hitSlop'];
}

const LoadingComponent = ({
	variant,
	type,
}: {
	type?: 'primary' | 'secondary';
	variant?: 'button' | 'icon';
}) => {
	if (variant === 'icon') {
		return (
			<ActivityIndicator
				color={type === 'primary' ? BaseColor.white : BaseColor.text}
			/>
		);
	}
	return (
		<CustomImage
			source={imagePaths?.loader}
			ContainerStyle={styles.imageContainer}
			loadingIndicator={false}
		/>
	);
};

const Content = ({
	loading,
	variant,
	type,
	icon,
	textStyle,
	title,
}: ContentProps) => {
	if (loading) {
		return <LoadingComponent variant={variant} type={type} />;
	}
	if (variant === 'icon') {
		return icon;
	}

	return (
		<>
			{Boolean(icon) && <View>{icon}</View>}
			<CustomText
				color={type === 'primary' ? BaseColor.white : BaseColor.primary}
				fontSize={moderateScale(18)}
				fontWeight={'medium'}
				style={textStyle}>
				{title}
			</CustomText>
		</>
	);
};
const CustomButton = ({
	type = 'primary',
	variant = 'button',
	title = 'Title',
	icon,
	revertIcon = false,
	loading = false,
	disabled = false,
	containerStyle,
	textStyle,
	onPress,
	hitSlop = 5,
}: CustomButtonProps) => {
	const isPrimary = type === 'primary';
	const isIconButton = variant === 'icon';

	const borderWidth = (() => {
		if (isPrimary) {
			return 0;
		} else if (isIconButton) {
			return 1;
		} else {
			return 2;
		}
	})();

	const scale = (pressed: boolean) => {
		if (isIconButton) {
			return pressed ? 0.96 : 1;
		} else {
			return pressed ? 0.99 : 1;
		}
	};

	const pressedBackgroungColorPrimary = isPrimary
		? BaseColor.primaryDark
		: BaseColor.primaryLight;

	const pressedBackgroungColorSecondary = isPrimary
		? BaseColor.primary
		: BaseColor.white;

	return (
		<Pressable
			disabled={disabled || loading}
			onPress={onPress}
			hitSlop={hitSlop}
			style={({pressed}) => [
				{
					transform: [{scale: scale(pressed)}],
					flexDirection: revertIcon ? 'row-reverse' : 'row',
					opacity: disabled ? 0.5 : 1,
					backgroundColor: pressed
						? pressedBackgroungColorPrimary
						: pressedBackgroungColorSecondary,
					borderWidth,
					borderColor: isIconButton
						? BaseColor.text
						: BaseColor.primary,
					alignSelf: isIconButton ? 'flex-start' : undefined,
				},
				styles.main,
				...(Array.isArray(containerStyle)
					? containerStyle
					: [containerStyle]),
			]}>
			<Content
				loading={loading}
				variant={variant}
				type={type}
				icon={icon}
				textStyle={textStyle}
				title={title}
			/>
		</Pressable>
	);
};

export default CustomButton;
