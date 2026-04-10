import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { DishRepository } from '../data/DishRepository';
import DishItem from '../components/DishItem';
import type { Dish } from '../types';

interface Props {
  onSelectDish: (dishId: string) => void;
}

const MenuScreen: React.FC<Props> = ({ onSelectDish }) => {
  const data = DishRepository.getMenu();

  const renderItem = ({ item }: { item: Dish }) => (
    <DishItem dish={item} onPress={(d: Dish) => onSelectDish(d.id)} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menú</Text>
      <FlatList
        data={data}
        keyExtractor={(it: Dish) => it.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  list: { paddingTop: 4, paddingBottom: 16 },
});

export default MenuScreen;
