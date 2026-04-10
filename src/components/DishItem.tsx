import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import type { Dish } from '../types';
import { MoneyFormat } from '../utils/MoneyFormat';

interface Props {
  dish: Dish;
  onPress?: (dish: Dish) => void;
}

const DishItem: React.FC<Props> = ({ dish, onPress }) => {
  const [failed, setFailed] = useState(false);

  const showImage = !!dish.image && !failed;

  // Si cambia la URL de la imagen, reseteamos el estado de error
  useEffect(() => {
    setFailed(false);
  }, [dish.image]);

  return (
    <Pressable
      onPress={() => onPress && onPress(dish)}
      style={styles.card}
      android_ripple={{ color: '#ddd' }}
      accessibilityRole="button"
      accessibilityLabel={`Abrir detalles de ${dish.name}`}
    >
      <View style={styles.row}>
        {showImage ? (
          <Image
            key={String(dish.image)}
            source={{ uri: dish.image as string }}
            style={styles.thumb}
            resizeMode="cover"
            onError={(e: any) => {
              setFailed(true);
              try {
                console.warn('Error cargando imagen (lista):', dish.image, e?.nativeEvent);
              } catch {}
            }}
            accessibilityLabel={`Imagen de ${dish.name}`}
          />
        ) : (
          <Text style={styles.emoji}>🍽️</Text>
        )}
        <View style={styles.info}>
          <Text style={styles.title}>{dish.name}</Text>
          <Text style={styles.desc} numberOfLines={2}>
            {dish.description}
          </Text>
          <Text style={styles.price}>{MoneyFormat.mxn(dish.priceMx)}</Text>
        </View>
      </View>
    </Pressable>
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
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
  },
  emoji: { fontSize: 36, width: 56, textAlign: 'center' },
  info: { flex: 1, paddingLeft: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#111' },
  desc: { fontSize: 13, color: '#444', marginTop: 2 },
  price: { fontSize: 14, fontWeight: '700', marginTop: 6 },
});

export default DishItem;
