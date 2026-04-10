import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useCart } from '../state/CartContext';
import { useAuth } from '../state/AuthContext';
import { useNotifications } from '../state/NotificationContext';
import CartItemRow from '../components/CartItemRow';
import type { CartItem } from '../types';
import { MoneyFormat } from '../utils/MoneyFormat';

interface Props {
  onRequireLogin: () => void;
}

const CartScreen: React.FC<Props> = ({ onRequireLogin }) => {
  const { items, increment, decrement, clear, totalMx } = useCart();
  const { isSignedIn, session } = useAuth();
  const { pushNotification } = useNotifications();
  const total = totalMx();
  const [showPaymentPrompt, setShowPaymentPrompt] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleGooglePay = () => {
    if (items.length === 0) return;

    if (!isSignedIn || !session) {
      setStatusMessage('Necesitas iniciar sesion antes de pagar con GPay demo.');
      onRequireLogin();
      return;
    }

    setStatusMessage(null);
    setShowPaymentPrompt(true);
  };

  const confirmGooglePay = () => {
    if (!session || items.length === 0) return;

    pushNotification({
      title: 'Pago aprobado con Google Pay',
      body: `Tu compra demo por ${MoneyFormat.mxn(total)} fue confirmada localmente.`,
      category: 'order',
    });
    clear();
    setShowPaymentPrompt(false);
    setStatusMessage(`Pago demo completado para ${session.email}.`);
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <CartItemRow item={item} onPlus={increment} onMinus={decrement} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Carrito</Text>

      {items.length === 0 && (
        <Text style={styles.empty}>Tu carrito está vacío. Ve al menú y agrega algo 🙂</Text>
      )}

      <FlatList
        data={items}
        keyExtractor={(it: CartItem, idx: number) => `${it.dish.id}:${idx}`}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      <View style={styles.divider} />
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalValue}>{MoneyFormat.mxn(total)}</Text>
      </View>

      {!isSignedIn && items.length > 0 && (
        <Text style={styles.loginHint}>
          Inicia sesion para completar el pago con GPay demo.
        </Text>
      )}

      {statusMessage && <Text style={styles.statusMessage}>{statusMessage}</Text>}

      <Pressable
        style={[
          styles.googlePayButton,
          items.length === 0 && styles.googlePayDisabled,
        ]}
        onPress={handleGooglePay}
        disabled={items.length === 0}
      >
        <Text style={styles.googlePayG}>G</Text>
        <Text style={styles.googlePayText}>Pay</Text>
      </Pressable>

      {showPaymentPrompt && session && items.length > 0 && (
        <View style={styles.paymentCard}>
          <Text style={styles.paymentTitle}>Confirmar pago demo</Text>
          <Text style={styles.paymentBody}>
            Vas a cobrar {MoneyFormat.mxn(total)} a la cuenta local {session.email}.
          </Text>
          <View style={styles.paymentActions}>
            <Pressable style={styles.cancelButton} onPress={() => setShowPaymentPrompt(false)}>
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </Pressable>
            <Pressable style={styles.confirmButton} onPress={confirmGooglePay}>
              <Text style={styles.confirmButtonText}>Pagar ahora</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  empty: { padding: 12, color: '#333', marginBottom: 8 },
  list: { paddingTop: 4, paddingBottom: 16 },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: '#ddd', marginVertical: 8 },
  totalRow: { flexDirection: 'row', alignItems: 'center' },
  totalLabel: { flex: 1, fontSize: 16, fontWeight: '700' },
  totalValue: { fontSize: 18, fontWeight: '800' },
  loginHint: {
    marginTop: 12,
    color: '#6B7280',
    lineHeight: 20,
  },
  statusMessage: {
    marginTop: 12,
    color: '#1D4ED8',
    lineHeight: 20,
    fontWeight: '600',
  },
  googlePayButton: {
    marginTop: 14,
    backgroundColor: '#111',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  googlePayDisabled: {
    opacity: 0.58,
  },
  googlePayG: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '800',
    marginRight: 4,
  },
  googlePayText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  paymentCard: {
    marginTop: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F9FAFB',
    padding: 14,
  },
  paymentTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  paymentBody: {
    marginTop: 8,
    color: '#4B5563',
    lineHeight: 20,
  },
  paymentActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  cancelButton: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    paddingVertical: 11,
    backgroundColor: '#fff',
  },
  cancelButtonText: {
    color: '#374151',
    fontWeight: '700',
  },
  confirmButton: {
    flex: 1,
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 11,
    backgroundColor: '#111827',
  },
  confirmButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
});

export default CartScreen;
