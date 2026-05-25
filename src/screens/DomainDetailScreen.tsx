import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Linking,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { domains } from '../data/domains';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DomainDetail'>;

const TABS = ['Overview', 'Learning Paths', 'Resources'] as const;
type Tab = typeof TABS[number];

export default function DomainDetailScreen({ route, navigation }: Props) {
  const { domainId } = route.params;
  const domain = domains.find((d) => d.id === domainId);
  const [activeTab, setActiveTab] = useState<Tab>('Overview');

  if (!domain) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Domain not found</Text>
      </View>
    );
  }

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: domain.title });
  }, [domain]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Domain hero banner */}
      <View style={styles.heroBanner}>
        <View style={styles.heroIcon}>
          <Feather name="database" size={28} color={Colors.primaryLight} />
        </View>
        <Text style={styles.heroTitle}>{domain.title}</Text>
        <Text style={styles.heroDesc}>{domain.description}</Text>
        <View style={styles.heroStats}>
          <View style={styles.heroStat}>
            <Text style={styles.heroStatValue}>{domain.concepts?.length || 0}</Text>
            <Text style={styles.heroStatLabel}>Concepts</Text>
          </View>
          <View style={styles.heroStatDivider} />
          <View style={styles.heroStat}>
            <Text style={styles.heroStatValue}>{domain.learningPaths?.length || 0}</Text>
            <Text style={styles.heroStatLabel}>Paths</Text>
          </View>
          <View style={styles.heroStatDivider} />
          <View style={styles.heroStat}>
            <Text style={styles.heroStatValue}>{domain.resources?.length || 0}</Text>
            <Text style={styles.heroStatLabel}>Resources</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Overview tab */}
        {activeTab === 'Overview' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Core Concepts</Text>
            {domain.concepts?.map((concept, i) => (
              <View key={i} style={styles.conceptCard}>
                <View style={styles.conceptHeader}>
                  <View style={styles.conceptNum}>
                    <Text style={styles.conceptNumText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.conceptTitle}>{concept.title}</Text>
                </View>
                <Text style={styles.conceptDesc}>{concept.description}</Text>
                {concept.subtopics && concept.subtopics.length > 0 && (
                  <View style={styles.subtopics}>
                    {concept.subtopics.map((s: string, j: number) => (
                      <View key={j} style={styles.subtopic}>
                        <View style={styles.subtopicDot} />
                        <Text style={styles.subtopicText}>{s}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Learning Paths tab */}
        {activeTab === 'Learning Paths' && (
          <View style={styles.section}>
            {domain.learningPaths?.map((path, i) => (
              <View key={i} style={styles.pathCard}>
                <View style={styles.pathHeader}>
                  <View style={[styles.pathLevel, { backgroundColor: getLevelColor(path.level) + '18' }]}>
                    <Text style={[styles.pathLevelText, { color: getLevelColor(path.level) }]}>
                      {path.level}
                    </Text>
                  </View>
                </View>
                <Text style={styles.pathTitle}>{path.title}</Text>
                <Text style={styles.pathDesc}>{path.description}</Text>
                <View style={styles.pathSteps}>
                  {path.steps?.map((step: { title: string; detail: string }, j: number) => (
                    <View key={j} style={styles.pathStep}>
                      <View style={styles.pathStepNum}>
                        <Text style={styles.pathStepNumText}>{j + 1}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.pathStepText}>{step.title}</Text>
                        {step.detail ? <Text style={[styles.pathStepText, { color: Colors.textMuted, fontSize: Typography.xs }]}>{step.detail}</Text> : null}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Resources tab */}
        {activeTab === 'Resources' && (
          <View style={styles.section}>
            {domain.resources?.map((res, i) => (
              <TouchableOpacity
                key={i}
                style={styles.resourceCard}
                onPress={() => res.url && Linking.openURL(res.url)}
                activeOpacity={0.85}
              >
                <View style={styles.resourceHeader}>
                  <View style={[styles.resourceType, { backgroundColor: getTypeColor(res.type) + '18' }]}>
                    <Text style={[styles.resourceTypeText, { color: getTypeColor(res.type) }]}>
                      {res.type}
                    </Text>
                  </View>
                  {res.free && (
                    <View style={styles.freeBadge}>
                      <Text style={styles.freeBadgeText}>Free</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.resourceTitle}>{res.title}</Text>
                <Text style={styles.resourceDesc}>{res.description}</Text>
                {res.url && (
                  <View style={styles.resourceLink}>
                    <Text style={styles.resourceLinkText}>Open resource</Text>
                    <Feather name="external-link" size={12} color={Colors.primary} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>
    </View>
  );
}

function getLevelColor(level: string): string {
  if (level?.toLowerCase().includes('beginner')) return Colors.success;
  if (level?.toLowerCase().includes('intermediate')) return Colors.warning;
  return Colors.primary;
}

function getTypeColor(type: string): string {
  const map: Record<string, string> = {
    course: Colors.primary,
    book: Colors.productMgmt,
    tool: Colors.finance,
    community: Colors.growth,
    article: Colors.dataEngineering,
    video: '#EF4444',
  };
  return map[type?.toLowerCase()] || Colors.primary;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { fontFamily: Typography.bodyFont, color: Colors.textMuted },

  heroBanner: {
    backgroundColor: Colors.sidebar,
    padding: Spacing.base,
    paddingBottom: Spacing.xl,
  },
  heroIcon: {
    width: 52,
    height: 52,
    borderRadius: Radius.lg,
    backgroundColor: 'rgba(129,140,248,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  heroTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.xl,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  heroDesc: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: Colors.sidebarText,
    lineHeight: 20,
    marginBottom: Spacing.base,
  },
  heroStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  heroStat: { flex: 1, alignItems: 'center' },
  heroStatValue: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.xl,
    color: Colors.primaryLight,
  },
  heroStatLabel: {
    fontFamily: Typography.monoFont,
    fontSize: 10,
    color: Colors.sidebarText,
    marginTop: 2,
  },
  heroStatDivider: { width: 1, height: 32, backgroundColor: 'rgba(255,255,255,0.1)' },

  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: Colors.primary },
  tabText: {
    fontFamily: Typography.bodyMedium,
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  tabTextActive: { color: Colors.primary, fontFamily: Typography.bodySemiBold },

  content: { flex: 1 },
  section: { padding: Spacing.base, gap: Spacing.md },
  sectionTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.lg,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },

  conceptCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  conceptHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.xs },
  conceptNum: {
    width: 26,
    height: 26,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  conceptNumText: { fontFamily: Typography.monoFont, fontSize: 11, color: Colors.primary },
  conceptTitle: { fontFamily: Typography.bodySemiBold, fontSize: Typography.base, color: Colors.textPrimary, flex: 1 },
  conceptDesc: { fontFamily: Typography.bodyFont, fontSize: Typography.sm, color: Colors.textSecondary, lineHeight: 20 },
  subtopics: { marginTop: Spacing.sm, gap: 4 },
  subtopic: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs },
  subtopicDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: Colors.primary, marginTop: 6 },
  subtopicText: { fontFamily: Typography.bodyFont, fontSize: Typography.xs, color: Colors.textMuted, flex: 1, lineHeight: 18 },

  pathCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  pathHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.sm },
  pathLevel: { paddingHorizontal: Spacing.sm, paddingVertical: 3, borderRadius: Radius.full },
  pathLevelText: { fontFamily: Typography.bodyMedium, fontSize: Typography.xs },
  pathDuration: { fontFamily: Typography.monoFont, fontSize: Typography.xs, color: Colors.textMuted },
  pathTitle: { fontFamily: Typography.displayFont, fontSize: Typography.md, color: Colors.textPrimary, marginBottom: 4 },
  pathDesc: { fontFamily: Typography.bodyFont, fontSize: Typography.sm, color: Colors.textSecondary, lineHeight: 20, marginBottom: Spacing.sm },
  pathSteps: { gap: Spacing.xs },
  pathStep: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs },
  pathStepNum: {
    width: 20,
    height: 20,
    borderRadius: Radius.full,
    backgroundColor: Colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  pathStepNumText: { fontFamily: Typography.monoFont, fontSize: 9, color: Colors.primary },
  pathStepText: { fontFamily: Typography.bodyFont, fontSize: Typography.sm, color: Colors.textSecondary, flex: 1, lineHeight: 20 },

  resourceCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  resourceHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginBottom: Spacing.sm },
  resourceType: { paddingHorizontal: Spacing.sm, paddingVertical: 3, borderRadius: Radius.full },
  resourceTypeText: { fontFamily: Typography.bodyMedium, fontSize: Typography.xs },
  freeBadge: { backgroundColor: Colors.success + '18', paddingHorizontal: Spacing.sm, paddingVertical: 3, borderRadius: Radius.full },
  freeBadgeText: { fontFamily: Typography.bodyMedium, fontSize: Typography.xs, color: Colors.success },
  resourceTitle: { fontFamily: Typography.bodySemiBold, fontSize: Typography.base, color: Colors.textPrimary, marginBottom: 4 },
  resourceDesc: { fontFamily: Typography.bodyFont, fontSize: Typography.sm, color: Colors.textSecondary, lineHeight: 20 },
  resourceLink: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: Spacing.sm },
  resourceLinkText: { fontFamily: Typography.bodySemiBold, fontSize: Typography.sm, color: Colors.primary },
});
