import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { loadJSON, saveJSON } from '../utils/LocalStore';
import type { AppNotification, NotificationCategory, NotificationPreferences } from '../types';

const NOTIFICATIONS_STORAGE_KEY = 'app_notifications';
const PREFERENCES_STORAGE_KEY = 'notification_preferences';

const defaultPreferences: NotificationPreferences = {
  orderUpdates: true,
  promos: false,
};

interface NotificationInput {
  title: string;
  body: string;
  category?: NotificationCategory;
}

interface NotificationContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  preferences: NotificationPreferences;
  pushNotification: (input: NotificationInput) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  updatePreferences: (patch: Partial<NotificationPreferences>) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

function shouldSkipNotification(
  category: NotificationCategory,
  preferences: NotificationPreferences
) {
  if (category === 'order' && !preferences.orderUpdates) return true;
  if (category === 'promo' && !preferences.promos) return true;
  return false;
}

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    loadJSON<AppNotification[]>(NOTIFICATIONS_STORAGE_KEY, [])
  );
  const [preferences, setPreferences] = useState<NotificationPreferences>(() =>
    loadJSON<NotificationPreferences>(PREFERENCES_STORAGE_KEY, defaultPreferences)
  );
  const [banner, setBanner] = useState<AppNotification | null>(null);

  useEffect(() => {
    saveJSON(NOTIFICATIONS_STORAGE_KEY, notifications);
  }, [notifications]);

  useEffect(() => {
    saveJSON(PREFERENCES_STORAGE_KEY, preferences);
  }, [preferences]);

  useEffect(() => {
    if (!banner) return;

    const timer = setTimeout(() => {
      setBanner((current) => (current?.id === banner.id ? null : current));
    }, 2600);

    return () => clearTimeout(timer);
  }, [banner]);

  const value = useMemo<NotificationContextValue>(
    () => ({
      notifications,
      unreadCount: notifications.filter((item) => !item.read).length,
      preferences,
      pushNotification: ({ title, body, category = 'system' }) => {
        if (shouldSkipNotification(category, preferences)) return;

        const entry: AppNotification = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
          title,
          body,
          category,
          createdAt: new Date().toISOString(),
          read: false,
        };

        setNotifications((current) => [entry, ...current]);
        setBanner(entry);
      },
      markAsRead: (id: string) => {
        setNotifications((current) =>
          current.map((item) => (item.id === id ? { ...item, read: true } : item))
        );
      },
      markAllAsRead: () => {
        setNotifications((current) => current.map((item) => ({ ...item, read: true })));
      },
      updatePreferences: (patch: Partial<NotificationPreferences>) => {
        setPreferences((current) => ({ ...current, ...patch }));
      },
    }),
    [notifications, preferences]
  );

  return (
    <NotificationContext.Provider value={value}>
      <View style={styles.root}>
        {children}
        {banner && (
          <View pointerEvents="none" style={styles.bannerWrap}>
            <View style={styles.banner}>
              <Text style={styles.bannerTitle}>{banner.title}</Text>
              <Text style={styles.bannerBody}>{banner.body}</Text>
            </View>
          </View>
        )}
      </View>
    </NotificationContext.Provider>
  );
};

export function useNotifications(): NotificationContextValue {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  bannerWrap: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
  },
  banner: {
    backgroundColor: '#1F2937',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  bannerBody: {
    color: '#E5E7EB',
    fontSize: 13,
    marginTop: 4,
  },
});
