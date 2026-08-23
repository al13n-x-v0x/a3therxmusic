import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

const { width } = Dimensions.get('window');

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 4,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(glowOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => onFinish(), 500);
    });
  }, []);

  return (
    <View style={styles.container}>
      {/* Background glow */}
      <Animated.View style={[styles.glowOrb, { opacity: glowOpacity }]} />
      
      {/* Main logo */}
      <Animated.View style={[styles.logoContainer, { opacity, transform: [{ scale }] }]}>
        <View style={styles.orbRing}>
          <View style={styles.orbInner}>
            <Text style={styles.orbLetter}>A</Text>
          </View>
        </View>
      </Animated.View>

      {/* App name */}
      <Animated.View style={[styles.titleContainer, { opacity }]}>
        <Text style={styles.title}>A.3.T.H.E.R</Text>
        <Text style={styles.subtitle}>MUSIC</Text>
        <Text style={styles.tagline}>Adaptive • Intelligent • Immersive</Text>
      </Animated.View>

      {/* Loading indicator */}
      <Animated.View style={[styles.loadingContainer, { opacity: glowOpacity }]}>
        <View style={styles.loadingBar}>
          <View style={styles.loadingFill} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowOrb: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: colors.glowPurple,
    opacity: 0.15,
  },
  logoContainer: {
    marginBottom: 40,
  },
  orbRing: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
  },
  orbInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbLetter: {
    color: colors.primary,
    fontSize: 48,
    fontWeight: 'bold',
  },
  titleContainer: {
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 8,
  },
  subtitle: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '300',
    letterSpacing: 12,
    marginTop: 4,
  },
  tagline: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 12,
    letterSpacing: 2,
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 100,
    width: 200,
  },
  loadingBar: {
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 1,
    overflow: 'hidden',
  },
  loadingFill: {
    height: '100%',
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: 1,
  },
});
