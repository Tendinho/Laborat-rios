import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/HomeScreen';
import MainActivity from './src/exercicio1/screens/MainActivity';
import SecondActivity from './src/exercicio1/screens/SecondActivity';
import ServiceScreen from './src/exercicio2/screens/ServiceScreen';
import PhoneStateScreen from './src/exercicio3/screens/PhoneStateScreen';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Laboratório #02' }}
        />
        <Stack.Screen 
          name="MainActivity" 
          component={MainActivity}
          options={{ title: 'Exercício I - Actividades' }}
        />
        <Stack.Screen 
          name="SecondActivity" 
          component={SecondActivity}
          options={{ title: 'Second Activity' }}
        />
        <Stack.Screen 
          name="ServiceDemo" 
          component={ServiceScreen}
          options={{ title: 'Exercício II - Serviços' }}
        />
        <Stack.Screen 
          name="PhoneState" 
          component={PhoneStateScreen}
          options={{ title: 'Exercício III - Broadcast Receivers' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;