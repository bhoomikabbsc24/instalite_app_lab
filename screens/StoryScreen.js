import React, { useEffect, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Animated
} from 'react-native';

export default function StoryScreen({ route, navigation }) {
  const { image } = route.params;

  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: false
    }).start();

    const timer = setTimeout(() => {
      navigation.goBack();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%']
  });

  return (
    <View style={styles.container}>
      <View style={styles.progressBarContainer}>
        <Animated.View style={[styles.progressBar, { width }]} />
      </View>

      <Image source={image} style={styles.fullImage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black'
  },

  progressBarContainer: {
    height: 4,
    width: '100%',
    backgroundColor: '#555',
    marginTop: 40
  },

  progressBar: {
    height: 4,
    backgroundColor: 'white'
  },

  fullImage: {
    flex: 1,
    resizeMode: 'contain'
  }
});