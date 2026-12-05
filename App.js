import { PaperProvider } from 'react-native-paper';
import Header from './Screens/Shared/Header';
import Main from './Navigators/Main';
import { NavigationContainer } from '@react-navigation/native'
export default function App() {
  return (
    <NavigationContainer>
      <PaperProvider>
        <Header />
        <Main />
      </PaperProvider>
    </NavigationContainer>

  );
}

