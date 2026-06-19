import { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import Layout from '../components/Layout';
import { colors, fonts, spacing, radii } from '../theme/tokens';

function RecordCard({ user, index }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Text style={styles.cardIndex}>
          {String(index + 1).padStart(2, '0')}
        </Text>
        <Text style={styles.cardUsername}>@{user.username}</Text>
      </View>

      <Text style={styles.cardName}>{user.name}</Text>

      <View style={styles.cardRow}>
        <Text style={styles.cardLabel}>email</Text>
        <Text style={styles.cardValue}>{user.email}</Text>
      </View>
      <View style={styles.cardRow}>
        <Text style={styles.cardLabel}>city</Text>
        <Text style={styles.cardValue}>{user.address?.city ?? '—'}</Text>
      </View>
    </View>
  );
}

export default function UsersScreen() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | success | error

  const loadUsers = useCallback(async () => {
    setStatus('loading');
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      );
      if (!response.ok) {
        throw new Error('Request failed with status ' + response.status);
      }
      const data = await response.json();
      setUsers(data);
      setStatus('success');
    } catch (err) {
      console.error('Failed to load users:', err);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return (
    <Layout>
      <FlatList
        data={status === 'success' ? users : []}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => (
          <RecordCard user={item} index={index} />
        )}
        contentContainerStyle={styles.listContent}
        onRefresh={loadUsers}
        refreshing={status === 'loading'}
        ListHeaderComponent={
          <View style={styles.head}>
            <Text style={styles.eyebrow}>field guide · vol. 02</Text>
            <Text style={styles.title}>The records on file</Text>
            <Text style={styles.sub}>
              {status === 'success'
                ? `${users.length} entries, fetched live from jsonplaceholder.typicode.com`
                : 'Fetched live from jsonplaceholder.typicode.com'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          status === 'loading' ? (
            <View style={styles.statusBox}>
              <ActivityIndicator color={colors.mossDeep} />
              <Text style={styles.statusText}>Pulling records…</Text>
            </View>
          ) : status === 'error' ? (
            <View style={styles.statusBox}>
              <Text style={[styles.statusText, styles.errorText]}>
                Couldn't reach the directory. Pull down to try again.
              </Text>
            </View>
          ) : null
        }
      />
    </Layout>
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  head: {
    gap: 10,
    marginBottom: spacing.sm,
  },
  eyebrow: {
    fontFamily: fonts.mono,
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.goldDeep,
    alignSelf: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: colors.borderStrong,
    paddingBottom: 4,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.ink,
  },
  sub: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    color: colors.inkSoft,
  },
  statusBox: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  statusText: {
    fontFamily: fonts.mono,
    fontSize: 13,
    color: colors.inkSoft,
  },
  errorText: {
    color: colors.errorText,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.paperRaised,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.card,
    padding: spacing.md,
    gap: 8,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.borderStrong,
    borderStyle: 'dashed',
    paddingTop: 8,
    marginTop: -2,
  },
  cardIndex: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.goldDeep,
  },
  cardUsername: {
    fontFamily: fonts.mono,
    fontSize: 11,
    color: colors.inkSoft,
  },
  cardName: {
    fontFamily: fonts.display,
    fontSize: 18,
    color: colors.ink,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 8,
  },
  cardLabel: {
    fontFamily: fonts.mono,
    fontSize: 10,
    textTransform: 'uppercase',
    color: colors.mossDeep,
    width: 46,
  },
  cardValue: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkSoft,
    flexShrink: 1,
  },
});
