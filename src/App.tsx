import type { TermsAndConditionsDialogOptions } from '@googlemaps/react-native-navigation-sdk';
import { NavigationProvider, TaskRemovedBehavior } from '@googlemaps/react-native-navigation-sdk';
import { NavigationContainer } from '@react-navigation/native';
import ThemedStatusBar from './components/ThemedStatusBar';
import RootStack from './navigators/RootStack';

const GoogleNavigationProvider = ({ children }: { children: React.ReactNode }) => {
  // Initialize Google Navigation SDK here with terms and conditions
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
