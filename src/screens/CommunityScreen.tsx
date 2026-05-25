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
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

const discussions = [
  {
    title: '增长黑客实战：从0到1的用户获取策略',
    category: '增长和流量',
    replies: 24,
    views: 312,
    time: '2h ago',
    hot: true,
  },
  {
    title: 'Data Engineering stack in 2025 — what are you using?',
    category: 'Data Engineering',
    replies: 18,
    views: 245,
    time: '5h ago',
    hot: true,
  },
  {
    title: '读《从0到1》有感：垄断思维的本质',
    category: '创业思维',
    replies: 31,
    views: 489,
    time: '1d ago',
    hot: false,
  },
  {
    title: 'How to structure equity splits for early co-founders?',
    category: '股份分配和融资',
    replies: 15,
    views: 198,
    time: '2d ago',
    hot: false,
  },
  {
    title: 'OKR vs KPI — which framework works better for startups?',
    category: '团队建设',
    replies: 22,
    views: 334,
    time: '3d ago',
    hot: false,
  },
];

const events = [
  {
    title: 'Monthly Reading Circle',
    date: 'Jun 7, 2025',
    time: '8:00 PM CST',
    type: 'Online',
    attendees: 34,
  },
  {
    title: 'Data Engineering Workshop',
    date: 'Jun 14, 2025',
    time: '2:00 PM CST',
    type: 'Online',
    attendees: 28,
  },
  {
    title: 'Startup Pitch & Feedback',
    date: 'Jun 21, 2025',
    time: '7:00 PM CST',
    type: 'Hybrid',
    attendees: 45,
  },
];

const categoryColors: Record<string, string> = {
  '增长和流量': Colors.growth,
  'Data Engineering': Colors.dataEngineering,
  '创业思维': Colors.productMgmt,
  '股份分配和融资': Colors.finance,
  '团队建设': Colors.primary,
};

export default function CommunityScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerContent}>
            <Text style={styles.headerEyebrow}>CONNECT & DISCUSS</Text>
            <Text style={styles.headerTitle}>Community</Text>
            <View style={styles.statsRow}>
              {[['500+', 'Members'], ['120+', 'Discussions'], ['12', 'Events/yr']].map(([v, l]) => (
                <View key={l} style={styles.statItem}>
                  <Text style={styles.statValue}>{v}</Text>
                  <Text style={styles.statLabel}>{l}</Text>
                </View>
              ))}
            </View>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Discussions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Discussions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          {discussions.map((d, i) => {
            const color = categoryColors[d.category] || Colors.primary;
            return (
              <TouchableOpacity key={i} style={styles.discussionCard} activeOpacity={0.85}>
                <View style={styles.discussionTop}>
                  <View style={[styles.categoryPill, { backgroundColor: color + '18' }]}>
                    <Text style={[styles.categoryPillText, { color }]}>{d.category}</Text>
                  </View>
                  {d.hot && (
                    <View style={styles.hotBadge}>
                      <Feather name="trending-up" size={10} color={Colors.warning} />
                      <Text style={styles.hotText}>Hot</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.discussionTitle}>{d.title}</Text>
                <View style={styles.discussionMeta}>
                  <View style={styles.metaItem}>
                    <Feather name="message-circle" size={12} color={Colors.textMuted} />
                    <Text style={styles.metaText}>{d.replies}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Feather name="eye" size={12} color={Colors.textMuted} />
                    <Text style={styles.metaText}>{d.views}</Text>
                  </View>
                  <Text style={styles.timeText}>{d.time}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Events */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          {events.map((e, i) => (
            <TouchableOpacity key={i} style={styles.eventCard} activeOpacity={0.85}>
              <View style={styles.eventDate}>
                <Text style={styles.eventDateText}>{e.date.split(',')[0].split(' ')[1]}</Text>
                <Text style={styles.eventMonth}>{e.date.split(' ')[0]}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{e.title}</Text>
                <View style={styles.eventMeta}>
                  <Feather name="clock" size={11} color={Colors.textMuted} />
                  <Text style={styles.eventMetaText}>{e.time}</Text>
                  <View style={styles.eventTypePill}>
                    <Text style={styles.eventTypeText}>{e.type}</Text>
                  </View>
                </View>
                <View style={styles.eventAttendees}>
                  <Feather name="users" size={11} color={Colors.primary} />
                  <Text style={styles.eventAttendeesText}>{e.attendees} attending</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA */}
        <View style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>Ready to contribute?</Text>
          <Text style={styles.ctaText}>
            Share your insights, start a discussion, or propose a new topic for the community.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Feather name="edit-3" size={15} color="#fff" />
            <Text style={styles.ctaButtonText}>Start a Discussion</Text>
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
    marginBottom: Spacing.base,
  },
  statsRow: { flexDirection: 'row', gap: Spacing.xl },
  statItem: {},
  statValue: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.lg,
    color: Colors.primaryLight,
  },
  statLabel: {
    fontFamily: Typography.monoFont,
    fontSize: 10,
    color: Colors.sidebarText,
    letterSpacing: 0.5,
  },

  scroll: { flex: 1 },
  section: { padding: Spacing.base, paddingTop: Spacing.xl, gap: Spacing.sm },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  sectionTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.lg,
    color: Colors.textPrimary,
  },
  seeAll: {
    fontFamily: Typography.bodyMedium,
    fontSize: Typography.sm,
    color: Colors.primary,
  },

  discussionCard: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  discussionTop: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginBottom: Spacing.xs },
  categoryPill: { paddingHorizontal: Spacing.sm, paddingVertical: 3, borderRadius: Radius.full },
  categoryPillText: { fontFamily: Typography.bodyMedium, fontSize: 10 },
  hotBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.warning + '18',
    paddingHorizontal: Spacing.xs,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  hotText: { fontFamily: Typography.bodyMedium, fontSize: 10, color: Colors.warning },
  discussionTitle: {
    fontFamily: Typography.bodyMedium,
    fontSize: Typography.sm,
    color: Colors.textPrimary,
    lineHeight: 20,
    marginBottom: Spacing.xs,
  },
  discussionMeta: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaText: { fontFamily: Typography.monoFont, fontSize: 10, color: Colors.textMuted },
  timeText: { fontFamily: Typography.monoFont, fontSize: 10, color: Colors.textMuted, marginLeft: 'auto' },

  eventCard: {
    flexDirection: 'row',
    gap: Spacing.sm,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.lg,
    padding: Spacing.base,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.sm,
  },
  eventDate: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryPale,
    borderRadius: Radius.md,
    padding: Spacing.xs,
  },
  eventDateText: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.lg,
    color: Colors.primary,
    lineHeight: 24,
  },
  eventMonth: {
    fontFamily: Typography.monoFont,
    fontSize: 9,
    color: Colors.primary,
    textTransform: 'uppercase',
  },
  eventInfo: { flex: 1 },
  eventTitle: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.sm,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  eventMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  eventMetaText: { fontFamily: Typography.monoFont, fontSize: 10, color: Colors.textMuted, flex: 1 },
  eventTypePill: {
    backgroundColor: Colors.surface,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  eventTypeText: { fontFamily: Typography.monoFont, fontSize: 9, color: Colors.textMuted },
  eventAttendees: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  eventAttendeesText: { fontFamily: Typography.bodyMedium, fontSize: Typography.xs, color: Colors.primary },

  ctaCard: {
    margin: Spacing.base,
    backgroundColor: Colors.sidebar,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
  },
  ctaTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.xl,
    color: '#FFFFFF',
    marginBottom: Spacing.xs,
  },
  ctaText: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: 'rgba(255,255,255,0.65)',
    lineHeight: 20,
    marginBottom: Spacing.base,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.md,
  },
  ctaButtonText: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.sm,
    color: '#FFFFFF',
  },
});
