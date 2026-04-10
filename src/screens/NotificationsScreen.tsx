import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNotifications } from '../state/NotificationContext';
import type { AppNotification } from '../types';

const categoryLabel: Record<AppNotification['category'], string> = {
  auth: 'Cuenta',
  order: 'Orden',
  promo: 'Promo',
  system: 'Sistema',
};

function formatTime(isoDate: string) {
  const date = new Date(isoDate);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const NotificationsScreen: React.FC = () => {
  const { notifications, unreadCount, markAllAsRead, markAsRead } = useNotifications();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Notificaciones</Text>
          <Text style={styles.subtitle}>
            {unreadCount > 0 ? `${unreadCount} sin leer` : 'Todo al día'}
          </Text>
        </View>
        <Pressable style={styles.readAllBtn} onPress={markAllAsRead}>
          <Text style={styles.readAllText}>Marcar todo</Text>
        </Pressable>
      </View>

      <FlatList<AppNotification>
        data={notifications}
        keyExtractor={(item: AppNotification) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Aún no hay notificaciones</Text>
            <Text style={styles.emptyBody}>
              Cuando inicies sesión, agregues productos o pagues una orden, aparecerán aquí.
            </Text>
          </View>
        }
        renderItem={({ item }: { item: AppNotification }) => (
          <Pressable
            onPress={() => markAsRead(item.id)}
            style={[styles.card, !item.read && styles.cardUnread]}
          >
            <View style={styles.cardRow}>
              <Text style={styles.badge}>{categoryLabel[item.category]}</Text>
              <Text style={styles.time}>{formatTime(item.createdAt)}</Text>
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardBody}>{item.body}</Text>
          </Pressable>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 4,
    color: '#4B5563',
  },
  readAllBtn: {
    backgroundColor: '#EEF2FF',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  readAllText: {
    color: '#1D4ED8',
    fontWeight: '600',
    fontSize: 13,
  },
  list: {
    paddingBottom: 16,
  },
  emptyCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  emptyBody: {
    marginTop: 8,
    color: '#4B5563',
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardUnread: {
    borderColor: '#93C5FD',
    backgroundColor: '#F8FBFF',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  time: {
    color: '#6B7280',
    fontSize: 12,
  },
  cardTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  cardBody: {
    marginTop: 6,
    color: '#374151',
    lineHeight: 20,
  },
});

export default NotificationsScreen;
