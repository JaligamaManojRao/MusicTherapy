import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getPatient, startTherapySession, getErrorMessage } from '../services/api';
import { AuthContext } from '../AuthContext';
import { useTheme } from '../ThemeContext';
import { BreathingOrb, PrimaryButton, greeting, space, type } from '../components/ui';

const getInitials = (name) => {
  if (!name) return '';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
};

const ACTIONS = [
  { title: 'Log vitals', hint: 'Heart rate, BP, GSR', icon: 'fitness', color: '#6366f1', route: 'VitalSigns' },
  { title: 'History', hint: 'Past sessions', icon: 'time', color: '#8b5cf6', route: 'History' },
  { title: 'Specialists', hint: 'Mumbai directory', icon: 'medical', color: '#f43f5e', route: 'Specialists' },
  { title: 'Reports', hint: 'Weekly insights', icon: 'bar-chart', color: '#10b981', route: 'WeeklyReport' },
];

export default function HomeScreen({ navigation }) {
  const { colors, radius, shadow } = useTheme();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);

  const { patientId, setPatientId } = useContext(AuthContext);

  const loadData = async () => {
    try {
      const data = await getPatient(patientId);
      setPatient(data);
      setLoadError(null);
    } catch (error) {
      console.error(error);
      setLoadError(getErrorMessage(error, 'Could not load your dashboard.'));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (patientId) loadData();
  }, [patientId]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleStartSession = async () => {
    try {
      setSessionLoading(true);
      const sessionData = await startTherapySession(patientId);
      navigation.navigate('TherapySession', { sessionData });
    } catch (error) {
      const noVitals = error?.response?.status === 400;
      Alert.alert(
        noVitals ? 'Vitals needed first' : 'Could not start session',
        getErrorMessage(error, 'Failed to start session.'),
        noVitals ? [{ text: 'Not now', style: 'cancel' }, { text: 'Log vitals', onPress: () => navigation.navigate('VitalSigns') }] : undefined
      );
    } finally {
      setSessionLoading(false);
    }
  };

  if (!loading && !patient) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <Ionicons name="cloud-offline-outline" size={56} color={colors.textSecondary} />
        <Text style={[type.title, { color: colors.text, marginTop: space.l }]}>Can't reach the server</Text>
        <Text style={[type.body, { color: colors.textSecondary, textAlign: 'center', marginTop: 6, paddingHorizontal: 30 }]}>{loadError}</Text>
        <PrimaryButton title="Try again" icon="refresh" onPress={() => { setLoading(true); loadData(); }} style={{ marginTop: space.xl, alignSelf: 'stretch', marginHorizontal: 40 }} />
        <TouchableOpacity onPress={() => setPatientId(null)} style={{ marginTop: space.l }}>
          <Text style={{ color: colors.textSecondary }}>Sign out</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (loading || !patient) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={[styles.loadingText, { color: colors.textSecondary }]}>Loading your dashboard…</Text>
      </View>
    );
  }

  const firstName = (patient.name || '').split(' ')[0];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient colors={[colors.primary, colors.primaryDark]} style={styles.topGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <SafeAreaView edges={['top']}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={styles.welcomeText}>{greeting()},</Text>
              <Text style={styles.headerTitle} numberOfLines={1}>{firstName}</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Profile')} accessibilityRole="button" accessibilityLabel="Open profile">
              <View style={styles.avatarMini}>
                <Text style={styles.avatarMiniText}>{getInitials(patient.name)}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero: breathing guide + start */}
        <View style={[styles.mainCard, { backgroundColor: colors.card }, shadow]}>
          <View style={styles.statusRow}>
            <View style={[styles.statusIndicator, { backgroundColor: colors.success }]} />
            <Text style={[styles.statusText, { color: colors.textSecondary }]}>Ready for a session</Text>
          </View>
          <View style={{ alignItems: 'center', marginVertical: space.s }}>
            <BreathingOrb size={150} />
          </View>
          <Text style={[styles.cardTagline, { color: colors.text }]}>Take a moment for yourself</Text>
          <Text style={[type.body, { color: colors.textSecondary, textAlign: 'center', marginBottom: space.l }]}>
            Log your vitals, then start a music session matched to how you feel.
          </Text>
          <PrimaryButton title="Begin Therapy" icon="play" onPress={handleStartSession} loading={sessionLoading} style={{ alignSelf: 'stretch' }} />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Wellness Hub</Text>

        <View style={styles.actionGrid}>
          {ACTIONS.map((a) => (
            <TouchableOpacity
              key={a.title}
              style={[styles.actionCard, { backgroundColor: colors.card }, shadow]}
              onPress={() => navigation.navigate(a.route)}
              accessibilityRole="button"
              accessibilityLabel={a.title}
              activeOpacity={0.8}
            >
              <View style={[styles.iconCircle, { backgroundColor: a.color + '1f' }]}>
                <Ionicons name={a.icon} size={26} color={a.color} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.text }]}>{a.title}</Text>
              <Text style={[styles.actionHint, { color: colors.textSecondary }]}>{a.hint}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={[styles.infoBanner, { backgroundColor: colors.accent }]}>
          <Ionicons name="information-circle" size={24} color={colors.primary} />
          <Text style={[styles.infoBannerText, { color: colors.primary }]}>
            Consistent listening helps reduce chronic stress levels.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, fontSize: 16, fontWeight: '500' },
  topGradient: { paddingBottom: 56, borderBottomLeftRadius: 36, borderBottomRightRadius: 36 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 12 },
  welcomeText: { color: 'rgba(255,255,255,0.85)', fontSize: 16, fontWeight: '500' },
  headerTitle: { color: '#fff', ...type.display },
  avatarMini: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  avatarMiniText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  scrollView: { marginTop: -40 },
  scrollContent: { paddingHorizontal: 20 },
  mainCard: { borderRadius: 28, padding: 22, marginBottom: 28 },
  statusRow: { flexDirection: 'row', alignItems: 'center' },
  statusIndicator: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  statusText: { ...type.caption, textTransform: 'uppercase' },
  cardTagline: { fontSize: 20, fontWeight: '700', marginBottom: 6, textAlign: 'center' },
  sectionTitle: { ...type.title, marginBottom: 16, marginLeft: 4 },
  actionGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  actionCard: { width: '48%', borderRadius: 20, padding: 18, marginBottom: 16 },
  iconCircle: { width: 50, height: 50, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  actionLabel: { fontSize: 16, fontWeight: '700' },
  actionHint: { fontSize: 12, marginTop: 2 },
  infoBanner: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, marginTop: 4 },
  infoBannerText: { flex: 1, marginLeft: 12, fontSize: 13, fontWeight: '500', lineHeight: 18 },
});
