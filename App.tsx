import {
  NavigationProvider,
  TaskRemovedBehavior,
  TermsAndConditionsDialogOptions,
} from '@googlemaps/react-native-navigation-sdk';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './src/navigators/RootStack';
import ThemedStatusBar from './src/components/ThemedStatusBar';

const GoogleNavigationProvider = ({ children }: { children: React.ReactNode }) => {
  // Initialize Google Navigation SDK here with termsAndConditionsDialogOptions if needed
  const termsAndConditionsDialogOptions: TermsAndConditionsDialogOptions = {
    title: 'Ny Google Navigation SDK App',
    companyName: 'My Company',
    showOnlyDisclaimer: true,
  };
  return (
    <NavigationProvider
      termsAndConditionsDialogOptions={termsAndConditionsDialogOptions}
      taskRemovedBehavior={TaskRemovedBehavior.CONTINUE_SERVICE}
    >
      {children}
    </NavigationProvider>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <GoogleNavigationProvider>
        <RootStack />
      </GoogleNavigationProvider>
      <ThemedStatusBar />
    </NavigationContainer>
  );
}
