import { FlatList, StyleSheet, RefreshControl, SafeAreaView, StatusBar } from 'react-native';
import React, { useEffect, useState } from 'react';
import ProductItem from './src/component/ProductItem';
import ActivityIndicator from './src/component/ActivityIndicator';
import SearchInput from './src/component/SearchInput';
import FetchingData from './src/services/FetchingData';
import { Product } from './src/model/product';
import LinearGradient from 'react-native-linear-gradient';

const App = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    const data = await FetchingData();
    setProducts(data);
  };

  useEffect(() => {
    const fetchInitial = async () => {
      setLoading(true);
      await loadData();
      setLoading(false);
    };
    fetchInitial();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const filteredProducts = products.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()),
    console.log("The Filtered Products are coming from here",( products.filter(item =>
      item.title.toLowerCase().includes(search.toLowerCase())))
  ));

  if (loading) {
    return <ActivityIndicator />;
  }

  return (
    <LinearGradient colors={['#87CEFA', '#FFD8A8']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <SearchInput value={search} onChangeText={setSearch} />
        <FlatList
          data={filteredProducts}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          renderItem={({ item }) => <ProductItem data={item} />}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    backgroundColor: '#f5f5f5',
  },
  safeArea: {
    flex: 1,
  },
  list: {
    padding: 4,
  },
});

export default App;
