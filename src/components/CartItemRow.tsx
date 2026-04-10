import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import type { CartItem } from '../types';
import { MoneyFormat } from '../utils/MoneyFormat';

interface Props {
  item: CartItem;
  onPlus: (dishId: string) => void;
  onMinus: (dishId: string) => void;
}

const CartItemRow: React.FC<Props> = ({ item, onPlus, onMinus }: Props) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.dish.name}</Text>
      <Text style={styles.unit}> {MoneyFormat.mxn(item.dish.priceMx)}</Text>
      <View style={styles.controls}>
        <Pressable style={[styles.btn, styles.btnOutlined]} onPress={() => onMinus(item.dish.id)}>
          <Text style={styles.btnText}>-</Text>
        </Pressable>
        <Text style={styles.qty}>{item.quantity}</Text>
        <Pressable style={[styles.btn, styles.btnOutlined]} onPress={() => onPlus(item.dish.id)}>
          <Text style={styles.btnText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  unit: { fontSize: 14, color: '#333', marginTop: 4 },
  controls: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 8 },
  btn: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnOutlined: { borderWidth: StyleSheet.hairlineWidth, borderColor: '#aaa' },
  btnText: { fontSize: 16, fontWeight: '700' },
  qty: { width: 40, textAlign: 'center', fontSize: 16, fontWeight: '700' },
});

export default CartItemRow;
