import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Text, TouchableOpacity, View, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../ThemeContext';

// Spacing / type scale shared by all screens
export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 };
export const type = {
  display: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  title: { fontSize: 20, fontWeight: '700' },
  body: { fontSize: 15, lineHeight: 22 },
  caption: { fontSize: 12, fontWeight: '600', letterSpacing: 0.4 },
};

// Anxiety level -> colour/label, used by badges everywhere
export const anxietyStyle = (level) => {
  switch (level) {
    case 'HIGH': return { bg: '#fee2e2', fg: '#b91c1c', label: 'High' };
    case 'MEDIUM': return { bg: '#ffedd5', fg: '#c2410c', label: 'Medium' };
    default: return { bg: '#d1fae5', fg: '#047857', label: 'Low' };
  }
};

export function Badge({ level }) {
  const s = anxietyStyle(level);
  return (
    <View style={{ backgroundColor: s.bg, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 }}>
      <Text style={{ color: s.fg, fontSize: 12, fontWeight: '700' }}>{s.label}</Text>
    </View>
  );
}

export function Card({ children, style }) {
  const { colors, shadow } = useTheme();
  return (
    <View style={[{ backgroundColor: colors.card, borderRadius: 20, padding: space.l }, shadow, style]}>
      {children}
    </View>
  );
}

export function PrimaryButton({ title, onPress, loading, icon, style, disabled }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={loading || disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={[{ borderRadius: 16, overflow: 'hidden', opacity: disabled ? 0.5 : 1 }, style]}
    >
      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ paddingVertical: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <>
            {icon ? <Ionicons name={icon} size={20} color="#fff" style={{ marginRight: 8 }} /> : null}
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>{title}</Text>
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

export function EmptyState({ icon, title, message, actionLabel, onAction }) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', padding: space.xxl }}>
      <View style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center', marginBottom: space.l }}>
        <Ionicons name={icon} size={40} color={colors.primary} />
      </View>
      <Text style={[type.title, { color: colors.text, marginBottom: 6, textAlign: 'center' }]}>{title}</Text>
      {message ? <Text style={[type.body, { color: colors.textSecondary, textAlign: 'center' }]}>{message}</Text> : null}
      {actionLabel ? <PrimaryButton title={actionLabel} onPress={onAction} style={{ marginTop: space.xl, alignSelf: 'stretch' }} /> : null}
    </View>
  );
}

// Soft pulsing orb that guides slow breathing (4s in / 4s out); used on Home and in sessions
export function BreathingOrb({ size = 140, showLabel = true, light = false }) {
  const { colors } = useTheme();
  const scale = useRef(new Animated.Value(0.7)).current;
  const [phase, setPhase] = useState('Breathe in');

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1, duration: 4000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.7, duration: 4000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    );
    loop.start();
    const timer = setInterval(() => setPhase((p) => (p === 'Breathe in' ? 'Breathe out' : 'Breathe in')), 4000);
    return () => { loop.stop(); clearInterval(timer); };
  }, [scale]);

  const ring = light ? 'rgba(255,255,255,0.18)' : 'rgba(99,102,241,0.15)';
  const core = light ? 'rgba(255,255,255,0.35)' : 'rgba(99,102,241,0.3)';
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', width: size, height: size }} accessible accessibilityLabel={phase}>
      <Animated.View style={{ position: 'absolute', width: size, height: size, borderRadius: size / 2, backgroundColor: ring, transform: [{ scale }] }} />
      <Animated.View style={{ width: size * 0.62, height: size * 0.62, borderRadius: size * 0.31, backgroundColor: core, transform: [{ scale }] }} />
      {showLabel ? (
        <Text style={{ position: 'absolute', color: light ? '#fff' : colors.primary, fontWeight: '600', fontSize: 13 }}>{phase}</Text>
      ) : null}
    </View>
  );
}

export const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};
