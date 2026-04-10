import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import type { TabRoute } from '../types';
import { useCart } from '../state/CartContext';

interface Props {
  tab: TabRoute;
  onChange: (t: TabRoute) => void;
}

const TabBar: React.FC<Props> = ({ tab, onChange }: Props) => {
  const { items } = useCart();
  const cartQty = items.reduce((acc, it) => acc + it.quantity, 0);

  return (
    <View style={styles.container}>
      <TabItem
        label="Menú"
        icon="🍽️"
        active={tab === 'Menu'}
        onPress={() => onChange('Menu')}
      />
      <TabItem
        label="Carrito"
        icon="🛒"
        active={tab === 'Cart'}
        badge={cartQty > 0 ? String(cartQty) : undefined}
        onPress={() => onChange('Cart')}
      />
      <TabItem
        label="Cuenta"
        icon="👤"
        active={tab === 'About'}
        onPress={() => onChange('About')}
      />
    </View>
  );
};

const TabItem: React.FC<{
  label: string;
  icon: string;
  active?: boolean;
  badge?: string;
  onPress: () => void;
}> = ({ label, icon, active, badge, onPress }: { label: string; icon: string; active?: boolean; badge?: string; onPress: () => void; }) => {
  return (
    <Pressable onPress={onPress} style={[styles.item, active && styles.itemActive]}
      android_ripple={{ color: '#ddd' }}>
      <View style={styles.iconWrap}>
        <Text style={[styles.icon, active && styles.iconActive]}>{icon}</Text>
        {badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </View>
      <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 62,
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ddd',
    backgroundColor: '#fff',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: '#fafafa',
  },
  iconWrap: { position: 'relative', padding: 2 },
  icon: { fontSize: 20, color: '#666' },
  iconActive: { color: '#111' },
  label: { fontSize: 12, color: '#666', marginTop: 2 },
  labelActive: { color: '#111', fontWeight: '600' },
  badge: {
    position: 'absolute',
    right: -12,
    top: -6,
    backgroundColor: '#E53935',
    borderRadius: 9,
    height: 18,
    minWidth: 18,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
});

export default TabBar;
