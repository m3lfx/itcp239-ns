import { StyleSheet, View } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import ProductContainer from './Screens/Product/ProductContainer';
import Header from './Screens/Shared/Header';
export default function App() {
  return (
    <PaperProvider>
      <View style={styles.container}>
        <Header />
        <ProductContainer />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
