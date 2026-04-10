import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert, Image } from 'react-native';
import { DishRepository } from '../data/DishRepository';
import { MoneyFormat } from '../utils/MoneyFormat';
import { useCart } from '../state/CartContext';
import { useNotifications } from '../state/NotificationContext';

interface Props {
  dishId: string;
  onBack: () => void;
}

const DishDetailScreen: React.FC<Props> = ({ dishId, onBack }: Props) => {
  const { add } = useCart();
  const { pushNotification } = useNotifications();

  const dish = useMemo(() => DishRepository.getById(dishId), [dishId]);
  const [failed, setFailed] = useState(false);

  if (!dish) {
    Alert.alert('Platillo no encontrado');
    onBack();
    return null;
  }

  const handleAdd = () => {
    add(dish);
    pushNotification({
      title: 'Producto agregado',
      body: `${dish.name} ya está en tu carrito.`,
      category: 'system',
    });
    Alert.alert('Agregado al carrito');
  };

  const showImage = !!dish.image && !failed;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {showImage ? (
        <Image
          source={{ uri: dish.image as string }}
          style={styles.hero}
          resizeMode="cover"
          onError={() => setFailed(true)}
          accessibilityLabel={`Imagen de ${dish.name}`}
        />
      ) : (
        <Text style={styles.emoji}>🍽️</Text>
      )}
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.desc}>{dish.description}</Text>
      <Text style={styles.price}>{MoneyFormat.mxn(dish.priceMx)}</Text>

      <Pressable style={styles.add} onPress={handleAdd} android_ripple={{ color: '#ddd' }}>
        <Text style={styles.addText}>Agregar al carrito</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  hero: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
  },
  emoji: { fontSize: 72, textAlign: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginTop: 8 },
  desc: { fontSize: 15, color: '#333', marginTop: 8 },
  price: { fontSize: 18, fontWeight: '800', marginTop: 12 },
  add: {
    marginTop: 16,
    backgroundColor: '#1976D2',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  addText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});

export default DishDetailScreen;
