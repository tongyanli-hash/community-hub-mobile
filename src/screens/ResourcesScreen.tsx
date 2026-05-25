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
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

const CATEGORIES = ['All', 'Frameworks', 'Articles', 'Tools', 'Templates'] as const;
type Category = typeof CATEGORIES[number];

const resources = [
  {
    category: 'Frameworks',
    title: 'Jobs-to-be-Done Framework',
    desc: 'Understand customer motivations by focusing on the job they hire your product to do.',
    tags: ['Product', 'Strategy'],
    icon: 'target' as const,
    color: Colors.productMgmt,
  },
  {
    category: 'Frameworks',
    title: 'OKR Goal-Setting System',
    desc: 'Align teams around measurable objectives and key results, used by Google and Intel.',
    tags: ['Management', 'Strategy'],
    icon: 'flag' as const,
    color: Colors.primary,
  },
  {
    category: 'Tools',
    title: 'Apache Airflow',
    desc: 'Open-source platform for authoring, scheduling, and monitoring data pipelines.',
    tags: ['Data Engineering', 'Open Source'],
    icon: 'wind' as const,
    color: Colors.dataEngineering,
  },
  {
    category: 'Tools',
    title: 'dbt (data build tool)',
    desc: 'Transform data in your warehouse using SQL-based data modeling best practices.',
    tags: ['Data Engineering', 'Analytics'],
    icon: 'database' as const,
    color: Colors.dataEngineering,
  },
  {
    category: 'Articles',
    title: 'The Lean Startup Methodology',
    desc: 'Eric Ries explains build-measure-learn cycles and validated learning for startups.',
    tags: ['Startup', 'Product'],
    icon: 'file-text' as const,
    color: Colors.finance,
  },
  {
    category: 'Articles',
    title: 'Understanding Unit Economics',
    desc: 'A deep dive into LTV, CAC, and payback period for SaaS and marketplace businesses.',
    tags: ['Finance', 'Growth'],
    icon: 'bar-chart-2' as const,
    color: Colors.growth,
  },
  {
    category: 'Templates',
    title: 'Startup Financial Model',
    desc: 'A 3-statement financial model template for early-stage startups with scenario planning.',
    tags: ['Finance', 'Fundraising'],
    icon: 'grid' as const,
    color: Colors.finance,
  },
  {
    category: 'Templates',
    title: 'Product Roadmap Template',
    desc: 'Quarterly roadmap template with themes, epics, and success metrics built in.',
    tags: ['Product', 'Planning'],
    icon: 'map' as const,
    color: Colors.productMgmt,
  },
];

export default function ResourcesScreen() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const filtered = resources.filter(
    (r) => activeCategory === 'All' || r.category === activeCategory
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerContent}>
            <Text style={styles.headerEyebrow}>CURATED LIBRARY</Text>
            <Text style={styles.headerTitle}>Resources</Text>
            <Text style={styles.headerSub}>
              Frameworks, articles, tools, and templates from the community.
            </Text>
          </View>
        </SafeAreaView>
      </View>

      {/* Category filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.chip, activeCategory === cat && styles.chipActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={[styles.chipText, activeCategory === cat && styles.chipTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {filtered.map((r, i) => (
            <TouchableOpacity key={i} style={styles.resourceCard} activeOpacity={0.85}>
              <View style={styles.cardTop}>
                <View style={[styles.iconBox, { backgroundColor: r.color + '18' }]}>
                  <Feather name={r.icon} size={18} color={r.color} />
                </View>
                <View style={[styles.categoryPill, { backgroundColor: r.color + '12' }]}>
                  <Text style={[styles.categoryPillText, { color: r.color }]}>{r.category}</Text>
                </View>
              </View>
              <Text style={styles.resourceTitle}>{r.title}</Text>
              <Text style={styles.resourceDesc}>{r.desc}</Text>
              <View style={styles.tags}>
                {r.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity style={styles.viewBtn}>
                <Text style={styles.viewBtnText}>View Resource</Text>
                <Feather name="arrow-right" size={13} color={Colors.primary} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Submit CTA */}
        <View style={styles.submitCard}>
          <Feather name="plus-circle" size={28} color={Colors.primaryLight} />
          <Text style={styles.submitTitle}>Share a Resource</Text>
          <Text style={styles.submitText}>
            Found something valuable? Submit it to the community library.
          </Text>
          <TouchableOpacity style={styles.submitBtn}>
            <Text style={styles.submitBtnText}>Submit Resource</Text>
          </TouchableOpacity>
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

  filterScroll: { maxHeight: 52, backgroundColor: Colors.surface },
  filterContent: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 5,
    borderRadius: Radius.full,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontFamily: Typography.bodyMedium, fontSize: Typography.xs, color: Colors.textSecondary },
  chipTextActive: { color: '#FFFFFF' },

  list: { flex: 1 },
  grid: { padding: Spacing.base, gap: Spacing.md },

  resourceCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.xl,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryPill: { paddingHorizontal: Spacing.sm, paddingVertical: 3, borderRadius: Radius.full },
  categoryPillText: { fontFamily: Typography.bodyMedium, fontSize: 10 },
  resourceTitle: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  resourceDesc: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs, marginBottom: Spacing.sm },
  tag: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagText: { fontFamily: Typography.monoFont, fontSize: 10, color: Colors.textMuted },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  viewBtnText: { fontFamily: Typography.bodySemiBold, fontSize: Typography.sm, color: Colors.primary },

  submitCard: {
    margin: Spacing.base,
    backgroundColor: Colors.sidebar,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  submitTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.xl,
    color: '#FFFFFF',
  },
  submitText: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: 'rgba(255,255,255,0.65)',
    textAlign: 'center',
    lineHeight: 20,
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.md,
    marginTop: Spacing.xs,
  },
  submitBtnText: { fontFamily: Typography.bodySemiBold, fontSize: Typography.sm, color: '#FFFFFF' },
});
