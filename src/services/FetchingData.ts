import axios from 'axios';
import { Product } from '../model/product';

export const FetchingData = async (): Promise<Product[]> => {
  try {
    const response = await axios.get('https://dummyjson.com/products');
    const products: Product[] = response.data.products.map(
      (item: Product) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        thumbnail: item.thumbnail,
      }),
    );
    console.log("The Data is coming From List here  is that her",products)
    return products;
  } catch (e) {
    console.log('Error while fetching data', e);
    return [];
  }
};

export default FetchingData;
