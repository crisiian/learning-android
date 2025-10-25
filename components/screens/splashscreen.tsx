import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function Splashscreen() {
	return (
		<View style={styles.container}>
			<Image
				source={require('../assets/splash-icon.png')}
				style={styles.image}
				resizeMode="contain"
			/>
			<Text style={styles.title}>Learning Android</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#fff',
	},
	image: {
		width: 200,
		height: 200,
		marginBottom: 16,
	},
	title: {
		fontSize: 22,
		fontWeight: '600',
	},
});
