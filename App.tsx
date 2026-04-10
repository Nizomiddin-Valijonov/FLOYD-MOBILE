import { NavigationContainer } from '@react-navigation/native';
import './global.css';
import { Provider } from 'react-redux';
import store from 'app/Store';
import { ContextProvider } from '~/context/Context';
import { AppNavigator } from '~/navigators/app-navigator';

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <ContextProvider>
          <AppNavigator />
        </ContextProvider>
      </NavigationContainer>
    </Provider>
  );
}
