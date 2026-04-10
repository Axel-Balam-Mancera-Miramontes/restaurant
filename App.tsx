import React, { useMemo, useState } from 'react';
import { SafeAreaView, StatusBar, View, Text, StyleSheet, Pressable } from 'react-native';
import { CartProvider } from './src/state/CartContext';
import { AuthProvider, useAuth } from './src/state/AuthContext';
import { NotificationProvider, useNotifications } from './src/state/NotificationContext';
import MenuScreen from './src/screens/MenuScreen';
import CartScreen from './src/screens/CartScreen';
import AboutScreen from './src/screens/AboutScreen';
import DishDetailScreen from './src/screens/DishDetailScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import LoginScreen from './src/screens/LoginScreen';
import TabBar from './src/components/TabBar';
import type { TabRoute } from './src/types';

type Route =
  | { kind: 'Tabs'; tab: TabRoute }
  | { kind: 'Detail'; dishId: string; fromTab: TabRoute }
  | { kind: 'Notifications'; fromTab: TabRoute }
  | { kind: 'Login'; fromTab: TabRoute };

function Root() {
  const [route, setRoute] = useState<Route>({ kind: 'Tabs', tab: 'Menu' });
  const { unreadCount } = useNotifications();
  const { isSignedIn } = useAuth();

  const title = useMemo(() => {
    if (route.kind === 'Detail') return 'Detalle';
    if (route.kind === 'Notifications') return 'Notificaciones';
    if (route.kind === 'Login') return isSignedIn ? 'Cuenta' : 'Acceso';
    switch (route.tab) {
      case 'Menu':
        return 'Menú';
      case 'Cart':
        return 'Carrito';
      case 'About':
        return 'Cuenta';
      default:
        return 'Taco App';
    }
  }, [isSignedIn, route]);

  const showTabs = route.kind === 'Tabs';
  const tabForNotifications = route.kind === 'Tabs' ? route.tab : 'Menu';

  const rightAction = route.kind === 'Tabs' ? (
    <Pressable onPress={() => setRoute({ kind: 'Notifications', fromTab: tabForNotifications })} style={styles.iconBtn}>
      <Text style={styles.iconText}>🔔</Text>
      {unreadCount > 0 && (
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>{unreadCount > 9 ? '9+' : unreadCount}</Text>
        </View>
      )}
    </Pressable>
  ) : (
    <View style={styles.iconBtn} />
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        {route.kind === 'Detail' ? (
          <Pressable onPress={() => setRoute({ kind: 'Tabs', tab: route.fromTab })} style={styles.backBtn}>
            <Text style={styles.backText}>‹ Volver</Text>
          </Pressable>
        ) : route.kind === 'Notifications' ? (
          <Pressable onPress={() => setRoute({ kind: 'Tabs', tab: route.fromTab })} style={styles.backBtn}>
            <Text style={styles.backText}>‹ Volver</Text>
          </Pressable>
        ) : route.kind === 'Login' ? (
          <Pressable onPress={() => setRoute({ kind: 'Tabs', tab: route.fromTab })} style={styles.backBtn}>
            <Text style={styles.backText}>‹ Volver</Text>
          </Pressable>
        ) : (
          <View style={styles.backBtn} />
        )}
        <Text style={styles.headerTitle}>{title}</Text>
        {rightAction}
      </View>

      <View style={styles.body}>
        {route.kind === 'Tabs' && route.tab === 'Menu' && (
          <MenuScreen onSelectDish={(id) => setRoute({ kind: 'Detail', dishId: id, fromTab: 'Menu' })} />
        )}
        {route.kind === 'Tabs' && route.tab === 'Cart' && (
          <CartScreen onRequireLogin={() => setRoute({ kind: 'Login', fromTab: 'Cart' })} />
        )}
        {route.kind === 'Tabs' && route.tab === 'About' && (
          <AboutScreen
            onOpenNotifications={() => setRoute({ kind: 'Notifications', fromTab: 'About' })}
            onOpenLogin={() => setRoute({ kind: 'Login', fromTab: 'About' })}
          />
        )}
        {route.kind === 'Detail' && (
          <DishDetailScreen
            dishId={route.dishId}
            onBack={() => setRoute({ kind: 'Tabs', tab: route.fromTab })}
          />
        )}
        {route.kind === 'Notifications' && <NotificationsScreen />}
        {route.kind === 'Login' && (
          <LoginScreen
            onCancel={() => setRoute({ kind: 'Tabs', tab: route.fromTab })}
            onSuccess={() => setRoute({ kind: 'Tabs', tab: route.fromTab })}
          />
        )}
      </View>

      {showTabs && (
        <TabBar
          tab={route.tab}
          onChange={(t) => setRoute({ kind: 'Tabs', tab: t })}
        />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <CartProvider>
          <Root />
        </CartProvider>
      </AuthProvider>
    </NotificationProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
    paddingHorizontal: 12,
  },
  backBtn: { width: 80, height: '100%', justifyContent: 'center' },
  backText: { fontSize: 16, color: '#007AFF' },
  headerTitle: { fontSize: 18, fontWeight: '600' },
  body: { flex: 1 },
  iconBtn: {
    width: 80,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 18,
  },
  headerBadge: {
    position: 'absolute',
    right: 18,
    top: 8,
    backgroundColor: '#E53935',
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  headerBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
