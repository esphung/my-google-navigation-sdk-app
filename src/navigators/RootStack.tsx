import type { NavigationProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import HomeScreenComponent from './../screens/HomeScreen';
import NavigationScreenComponent from './../screens/NavigationScreen';
import MultipleMapsScreenComponent from '../screens/MultipleMapsScreen';
import IntegrationTestsScreenComponent from '../screens/IntegrationTestsScreen';

export type ScreenNames = ['Home', 'Navigation', 'Multiple maps', 'Integration tests'];

export type RootStackParamList = Record<ScreenNames[number], undefined>;
export type StackNavigation = NavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator();

enum RootStackRoutes {
  HomeScreen = 'Home',
  Navigation = 'Navigation',
  MultipleMaps = 'Multiple maps',
  IntegrationTests = 'Integration tests',
}

function RootStack() {
  return (
    <Stack.Navigator
      initialRouteName={RootStackRoutes.HomeScreen}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={RootStackRoutes.HomeScreen} component={HomeScreenComponent} />
      <Stack.Screen name={RootStackRoutes.Navigation} component={NavigationScreenComponent} />
      <Stack.Screen name={RootStackRoutes.MultipleMaps} component={MultipleMapsScreenComponent} />
      <Stack.Screen
        name={RootStackRoutes.IntegrationTests}
        component={IntegrationTestsScreenComponent}
      />
    </Stack.Navigator>
  );
}

export default RootStack;
