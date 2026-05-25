import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { readingListParts, type Part, type Category, type Book } from '../data/readingList';
import { Colors, Typography, Spacing, Radius, Shadow } from '../theme';

export default function ReadingListScreen() {
  const [search, setSearch] = useState('');
  const [selectedPart, setSelectedPart] = useState<string | null>(null);

  const parts = readingListParts;

  const filteredParts = useMemo(() => {
    const q = search.toLowerCase();
    return parts
      .filter((p: Part) => !selectedPart || p.shortName === selectedPart)
      .map((part: Part) => ({
        ...part,
        categories: part.categories.map((cat: Category) => ({
          ...cat,
          books: cat.books.filter(
            (b: Book) =>
              !q ||
              b.title.toLowerCase().includes(q) ||
              b.author.toLowerCase().includes(q)
          ),
        })).filter((cat: Category) => cat.books.length > 0),
      }))
      .filter((p: Part) => p.categories.length > 0);
  }, [search, selectedPart]);

  const totalBooks = parts.reduce(
    (sum: number, p: Part) => sum + p.categories.reduce((s: number, c: Category) => s + c.books.length, 0),
    0
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <SafeAreaView edges={['top']}>
          <View style={styles.headerContent}>
            <Text style={styles.headerEyebrow}>CURATED COLLECTION</Text>
            <Text style={styles.headerTitle}>Reading List</Text>
            <Text style={styles.headerSub}>{totalBooks} books across 8 domains</Text>

            {/* Search */}
            <View style={styles.searchRow}>
              <Feather name="search" size={15} color={Colors.sidebarText} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search books or authors..."
                placeholderTextColor={Colors.sidebarText}
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
              />
              {search.length > 0 && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Feather name="x" size={15} color={Colors.sidebarText} />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Part filter chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        <TouchableOpacity
          style={[styles.chip, !selectedPart && styles.chipActive]}
          onPress={() => setSelectedPart(null)}
        >
          <Text style={[styles.chipText, !selectedPart && styles.chipTextActive]}>
            All {totalBooks}
          </Text>
        </TouchableOpacity>
          {parts.map((p: Part) => {
            const count = p.categories.reduce((s: number, c: Category) => s + c.books.length, 0);
          const active = selectedPart === p.shortName;
          return (
            <TouchableOpacity
              key={p.shortName}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setSelectedPart(active ? null : p.shortName)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {p.shortName} · {count}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Book list */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {filteredParts.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="search" size={32} color={Colors.textMuted} />
            <Text style={styles.emptyText}>No books found</Text>
          </View>
        ) : (
          filteredParts.map((part: Part) => (
            <View key={part.shortName} style={styles.partSection}>
              {/* Part header */}
              <View style={styles.partHeader}>
                <View style={styles.partBadge}>
                  <Text style={styles.partBadgeText}>{part.shortName}</Text>
                </View>
                <View style={styles.partHeaderText}>
                  <Text style={styles.partTitle}>{part.name}</Text>
                  <Text style={styles.partMeta}>
                    {part.categories.reduce((s: number, c: Category) => s + c.books.length, 0)} books
                  </Text>
                </View>
              </View>

              {/* Categories */}
              {part.categories.map((cat: Category) => (
                <View key={cat.name} style={styles.categorySection}>
                  <View style={styles.categoryHeader}>
                    <Text style={styles.categoryName}>{cat.name}</Text>
                    <Text style={styles.categoryCount}>{cat.books.length}</Text>
                  </View>
                  {cat.books.map((book: Book) => (
                    <View key={book.book} style={styles.bookCard}>
                      <View style={styles.bookNumber}>
                        <Text style={styles.bookNumberText}>{book.book}</Text>
                      </View>
                      <View style={styles.bookInfo}>
                        <Text style={styles.bookTitle}>{book.title}</Text>
                        <Text style={styles.bookAuthor}>{book.author}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          ))
        )}
        <View style={{ height: Spacing['3xl'] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  // Header
  header: { backgroundColor: Colors.sidebar, paddingBottom: Spacing.base },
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
    marginBottom: 2,
  },
  headerSub: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: Colors.sidebarText,
    marginBottom: Spacing.base,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm - 2,
    gap: Spacing.xs,
  },
  searchIcon: { marginRight: 2 },
  searchInput: {
    flex: 1,
    fontFamily: Typography.bodyFont,
    fontSize: Typography.sm,
    color: '#FFFFFF',
    padding: 0,
  },

  // Filter chips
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
  chipText: {
    fontFamily: Typography.bodyMedium,
    fontSize: Typography.xs,
    color: Colors.textSecondary,
  },
  chipTextActive: { color: '#FFFFFF' },

  // List
  list: { flex: 1 },
  emptyState: {
    alignItems: 'center',
    paddingTop: Spacing['5xl'],
    gap: Spacing.sm,
  },
  emptyText: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.base,
    color: Colors.textMuted,
  },

  // Part
  partSection: { marginBottom: Spacing.sm },
  partHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  partBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.sm,
  },
  partBadgeText: {
    fontFamily: Typography.monoFont,
    fontSize: Typography.xs,
    color: '#FFFFFF',
  },
  partHeaderText: { flex: 1 },
  partTitle: {
    fontFamily: Typography.displayFont,
    fontSize: Typography.lg,
    color: Colors.textPrimary,
    lineHeight: 26,
  },
  partMeta: {
    fontFamily: Typography.monoFont,
    fontSize: Typography.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },

  // Category
  categorySection: { paddingHorizontal: Spacing.base, paddingTop: Spacing.md },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  categoryName: {
    fontFamily: Typography.bodySemiBold,
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
  categoryCount: {
    fontFamily: Typography.monoFont,
    fontSize: Typography.xs,
    color: Colors.textMuted,
    backgroundColor: Colors.surface,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.full,
  },

  // Book card
  bookCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  bookNumber: {
    width: 28,
    height: 28,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryPale,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  bookNumberText: {
    fontFamily: Typography.monoFont,
    fontSize: 10,
    color: Colors.primary,
  },
  bookInfo: { flex: 1 },
  bookTitle: {
    fontFamily: Typography.bodyMedium,
    fontSize: Typography.sm,
    color: Colors.textPrimary,
    lineHeight: 20,
    marginBottom: 2,
  },
  bookAuthor: {
    fontFamily: Typography.bodyFont,
    fontSize: Typography.xs,
    color: Colors.textMuted,
  },
});
