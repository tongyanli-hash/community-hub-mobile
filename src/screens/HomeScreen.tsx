import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { TabParamList } from '../navigation';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

const { width } = Dimensions.get('window');

const HERO_IMAGE = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663273273644/HCJmvRPNXzYHmA4mt7a4Uy/hero-warm-7g5yWi57oSXZMKxAL35BZM.webp';

const stats = [
  { value: '100', label: 'Curated Books' },
  { value: '8', label: 'Domains' },
  { value: '30+', label: 'Categories' },
  { value: '500+', label: 'Members' },
];

const features = [
  {
    icon: 'book-open' as const,
    title: 'Reading List',
    desc: '100 books across 8 domains of business knowledge.',
    tab: 'ReadingList' as keyof TabParamList,
    color: Colors.primary,
  },
  {
    icon: 'layers' as const,
    title: 'Knowledge Domains',
    desc: 'Deep-dive curricula with learning paths and tools.',
    tab: 'Domains' as keyof TabParamList,
    color: '#EC4899',
  },
  {
    icon: 'users' as const,
    title: 'Community',
    desc: 'Connect with fellow learners and share insights.',
    tab: 'Community' as keyof TabParamList,
    color: '#10B981',
  },
  {
    icon: 'archive' as const,
    title: 'Resources',
    desc: 'Curated articles, frameworks, templates and tools.',
    tab: 'Resources' as keyof TabParamList,
    color: '#F59E0B',
  },
];

export default function HomeScreen() {
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} bounces>
        {/* Hero */}
        <ImageBackground source={{ uri: HERO_IMAGE }} style={styles.hero} resizeMode="cover">
          <View style={styles.heroOverlay}>
            <SafeAreaView edges={['top']}>
              <View style={styles.heroContent}>
                <Text style={styles.heroEyebrow}>COMMUNITY KNOWLEDGE HUB</Text>
                <Text style={styles.heroTitle}>Learn Together,{'\n'}
                  <Text style={styles.heroTitleAccent}>Grow Further</Text>
                </Text>
                <Text style={styles.heroSubtitle}>
                  A curated knowledge platform for entrepreneurs and business builders.
                </Text>
                <View style={styles.heroButtons}>
                  <TouchableOpacity
                    style={styles.btnPrimary}
                    onPress={() => navigation.navigate('ReadingList')}
                  >
                    <Feather name="book-open" size={15} color="#fff" />
                    <Text style={styles.btnPrimaryText}>Reading List</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.btnSecondary}
                    onPress={() => navigation.navigate('Community')}
                  >
                    <Text style={styles.btnSecondaryText}>Join Community</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </SafeAreaView>
          </View>
        </ImageBackground>

        {/* Stats bar */}
        <View style={styles.statsBar}>
          {stats.map((s, i) => (
            <View key={i} style={[styles.statItem, i < stats.length - 1 && styles.statBorder]}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label.toUpperCase()}</Text>
            </View>
          ))}
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionEyebrow}>WHAT WE OFFER</Text>
          <Text style={styles.sectionTitle}>Everything you need to{'\n'}accelerate your learning</Text>
          <View style={styles.featureGrid}>
            {features.map((f, i) => (
              <TouchableOpacity
                key={i}
                style={styles.featureCard}
                onPress={() => navigation.navigate(f.tab)}
                activeOpacity={0.85}
              >
                <View style={[styles.featureIcon, { backgroundColor: f.color + '18' }]}>
                  <Feather name={f.icon} size={20} color={f.color} />
                </View>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureDesc}>{f.desc}</Text>
                <View style={styles.featureLink}>
                  <Text style={[styles.featureLinkText, { color: f.color }]}>Explore</Text>
                  <Feather name="arrow-right" size={13} color={f.color} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Mission */}
        <View style={styles.missionSection}>
          <Text style={styles.missionEyebrow}>OUR MISSION</Text>
          <Text style={styles.missionTitle}>Knowledge shared is{'\n'}knowledge multiplied</Text>
          <Text style={styles.missionText}>
            We believe the best way to learn is together. Our community brings together entrepreneurs,
            investors, and business builders committed to continuous learning and mutual growth.
          </Text>
          <View style={styles.missionTags}>
            {['Business Growth', 'Innovation', 'Global Perspective'].map((tag) => (
              <View key={tag} style={styles.missionTag}>
                <Text style={styles.missionTagText}>{tag}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity
            style={styles.btnPrimaryFull}
            onPress={() => navigation.navigate('Community')}
          >
            <Text style={styles.btnPrimaryText}>Join the Community</Text>
            <Feather name="arrow-right" size={15} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  // Hero
  hero: { width: '100%', minHeight: 380 },
  heroOverlay: {
    flex: 1,
    minHeight: 380,
    backgroundColor: 'rgba(10,10,20,0.62)',
    paddingHorizontal: Spacing.base,
    paddingBottom: Spacing['2xl'],
  },
  heroContent: { paddingTop: Spacing.lg },
  heroEyebrow: {
    fontFamily: Typography.monoFont,
    fontSize: Typography.xs,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 2,
    marginBottom: Spacing.md,
  },
  heroTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography['3xl'],
    color: '#FFFFFF',
    lineHeight: 42,
    marginBottom: Spacing.md,
  },
  heroTitleAccent: { color: Colors.primaryLight },
  heroSubtitle: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.base,
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 22,
    marginBottom: Spacing.xl,
    maxWidth: width * 0.75,
  },
  heroButtons: { flexDirection: 'row', gap: Spacing.sm },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.md,
  },
  btnPrimaryText: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.sm,
    color: '#FFFFFF',
  },
  btnSecondary: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.md,
  },
  btnSecondaryText: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.sm,
    color: '#FFFFFF',
  },
  btnPrimaryFull: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    marginTop: Spacing.xl,
  },

  // Stats
  statsBar: {
    flexDirection: 'row',
    backgroundColor: Colors.sidebar,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.base,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statBorder: { borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.1)' },
  statValue: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.xl,
    color: Colors.primaryLight,
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: Typography.monoFont,
    fontSize: 9,
    color: Colors.sidebarText,
    letterSpacing: 0.8,
    textAlign: 'center',
  },

  // Section
  section: { padding: Spacing.base, paddingTop: Spacing['2xl'] },
  sectionEyebrow: {
    fontFamily: Typography.monoFont,
    fontSize: Typography.xs,
    color: Colors.primary,
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography['2xl'],
    color: Colors.textPrimary,
    lineHeight: 34,
    marginBottom: Spacing.xl,
  },

  // Feature cards
  featureGrid: { gap: Spacing.md },
  featureCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  featureTitle: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.md,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  featureDesc: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  featureLink: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  featureLinkText: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.sm,
  },

  // Mission
  missionSection: {
    margin: Spacing.base,
    backgroundColor: Colors.sidebar,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
  },
  missionEyebrow: {
    fontFamily: Typography.monoFont,
    fontSize: Typography.xs,
    color: Colors.primaryLight,
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  missionTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography['2xl'],
    color: '#FFFFFF',
    lineHeight: 32,
    marginBottom: Spacing.md,
  },
  missionText: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: 'rgba(255,255,255,0.65)',
    lineHeight: 22,
    marginBottom: Spacing.base,
  },
  missionTags: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs, marginBottom: Spacing.sm },
  missionTag: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  missionTagText: {
    fontFamily: Typography.bodyMedium,
    fontSize: Typography.xs,
    color: 'rgba(255,255,255,0.7)',
  },
});
