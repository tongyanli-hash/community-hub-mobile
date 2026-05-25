import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation';
import { domains } from '../data/domains';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

const domainColors: Record<string, string> = {
  'data-engineering': Colors.dataEngineering,
  'product-management': Colors.productMgmt,
  'startup-finance': Colors.finance,
  'growth-marketing': Colors.growth,
};

const domainIcons: Record<string, keyof typeof Feather.glyphMap> = {
  'data-engineering': 'database',
  'product-management': 'box',
  'startup-finance': 'trending-up',
  'growth-marketing': 'zap',
};

export default function DomainsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerContent}>
            <Text style={styles.headerEyebrow}>SPECIALIZED LEARNING</Text>
            <Text style={styles.headerTitle}>Knowledge Domains</Text>
            <Text style={styles.headerSub}>
              Deep-dive curricula with learning paths, tools, and reading list cross-links.
            </Text>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          {domains.map((domain) => {
            const color = domainColors[domain.id] || Colors.primary;
            const icon = domainIcons[domain.id] || 'layers';
            const isAvailable = domain.status === 'active';

            return (
              <TouchableOpacity
                key={domain.id}
                style={[styles.domainCard, !isAvailable && styles.domainCardDisabled]}
                onPress={() => isAvailable && navigation.navigate('DomainDetail', { domainId: domain.id })}
                activeOpacity={isAvailable ? 0.85 : 1}
              >
                <View style={styles.domainCardTop}>
                  <View style={[styles.domainIcon, { backgroundColor: color + '18' }]}>
                    <Feather name={icon} size={22} color={color} />
                  </View>
                  {isAvailable ? (
                    <View style={[styles.statusBadge, { backgroundColor: color + '18' }]}>
                      <View style={[styles.statusDot, { backgroundColor: color }]} />
                      <Text style={[styles.statusText, { color }]}>Available</Text>
                    </View>
                  ) : (
                    <View style={styles.comingSoonBadge}>
                      <Text style={styles.comingSoonText}>Coming Soon</Text>
                    </View>
                  )}
                </View>

                <Text style={[styles.domainTitle, !isAvailable && styles.domainTitleMuted]}>
                  {domain.title}
                </Text>
                <Text style={styles.domainDesc}>{domain.description}</Text>

                {isAvailable && (
                  <View style={styles.domainMeta}>
                    <View style={styles.metaItem}>
                      <Feather name="book-open" size={12} color={Colors.textMuted} />
                      <Text style={styles.metaText}>{domain.concepts?.length || 0} concepts</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Feather name="map" size={12} color={Colors.textMuted} />
                      <Text style={styles.metaText}>{domain.learningPaths?.length || 0} learning paths</Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Feather name="tool" size={12} color={Colors.textMuted} />
                      <Text style={styles.metaText}>{domain.resources?.length || 0} resources</Text>
                    </View>
                  </View>
                )}

                {isAvailable && (
                  <View style={[styles.exploreRow, { borderTopColor: color + '20' }]}>
                    <Text style={[styles.exploreText, { color }]}>Explore Domain</Text>
                    <Feather name="arrow-right" size={14} color={color} />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: { backgroundColor: Colors.sidebar, paddingBottom: Spacing.xl },
  headerContent: { paddingHorizontal: Spacing.base, paddingTop: Spacing.sm },
  headerEyebrow: {
    fontFamily: Typography.monoFont,
    fontSize: Typography.xs,
    color: 'rgba(255,255,255,0.45)',
    letterSpacing: 2,
    marginBottom: Spacing.xs,
  },
  headerTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography['2xl'],
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSub: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: Colors.sidebarText,
    lineHeight: 20,
  },

  list: { flex: 1 },
  section: { padding: Spacing.base, gap: Spacing.md },

  domainCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  domainCardDisabled: { opacity: 0.6 },
  domainCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  domainIcon: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontFamily: Typography.bodyMedium, fontSize: Typography.xs },
  comingSoonBadge: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  comingSoonText: {
    fontFamily: Typography.bodyMedium,
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },

  domainTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.lg,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  domainTitleMuted: { color: Colors.textSecondary },
  domainDesc: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },

  domainMeta: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    marginBottom: Spacing.sm,
  },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: {
    fontFamily: Typography.monoFont,
    fontSize: 10,
    color: Colors.textMuted,
  },

  exploreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
  },
  exploreText: { fontFamily: Typography.bodySemiBold, fontSize: Typography.sm },
});
