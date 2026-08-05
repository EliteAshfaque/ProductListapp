import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';
import { Product } from '../model/product';

const ProductItem = ({ data }: { data: Product }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: data.thumbnail }} style={styles.image} />
      <Text style={styles.title} numberOfLines={2}>
        {data.title}
      </Text>
      <Text style={styles.price}>${data.price}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  image: {
    width: '100%',
    height: 120,
    borderRadius: 6,
    resizeMode: 'cover',
  },
  title: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },
  price: {
    marginTop: 4,
    fontSize: 13,
    color: '#007AFF',
    fontWeight: '700',
  },
});

export default ProductItem;
