import { PaperProvider } from 'react-native-paper';
import Header from './Screens/Shared/Header';
import Main from './Navigators/Main';
import { NavigationContainer } from '@react-navigation/native'
import { Provider } from 'react-redux';
import store from './Redux/store';
import Toast from 'react-native-toast-message';
import DrawerNavigator from './Navigators/DrawerNavigator';
export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <PaperProvider>
          <Header />
          {/* <Main /> */}
          <DrawerNavigator />
        </PaperProvider>
      </NavigationContainer>
      <Toast />
    </Provider>


  );
}

