import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Button, StyleSheet, View } from 'react-native';

import type { NavigationInitErrorCode } from '@googlemaps/react-native-navigation-sdk';
import {
  NavigationView,
  RouteStatus,
  type ArrivalEvent,
  type Circle,
  type LatLng,
  type Location,
  type MapViewCallbacks,
  type MapViewController,
  type Marker,
  type NavigationAutoCallbacks,
  type NavigationCallbacks,
  type NavigationViewCallbacks,
  type NavigationViewController,
  type TurnByTurnEvent,
  type Polygon,
  type Polyline,
  useNavigation,
  useNavigationAuto,
  type CustomNavigationAutoEvent,
} from '@googlemaps/react-native-navigation-sdk';
import MapsControls from '../components/MapControls';
import NavigationControls from '../components/NavigationControls';
import OverlayModal from '../components/OverlayModal';
import useLocationPermissions from '../hooks/useLocationPermissions';
import RequiredScreen from './RequiredScreen';
import ThemedScreen from '../components/ThemedScreen';
import type { StackNavigation } from '../navigators/RootStack';
import { useNavigation as useReactNavigation } from '@react-navigation/native';

enum OverlayType {
  None = 'None',
  NavControls = 'NavControls',
  MapControls = 'MapControls',
  AutoMapControls = 'AutoMapControls',
}

const NavigationScreen = () => {
  const { arePermissionsApproved, checkAndRequestPermissions } = useLocationPermissions();
  const [overlayType, setOverlayType] = useState<OverlayType>(OverlayType.None);
  const [mapViewController, setMapViewController] = useState<MapViewController | null>(null);
  const [navigationViewController, setNavigationViewController] =
    useState<NavigationViewController | null>(null);

  const { goBack } = useReactNavigation<StackNavigation>();

  const {
    mapViewAutoController,
    addListeners: addAutoListener,
    removeListeners: removeAutoListeners,
  } = useNavigationAuto();
  const [mapViewAutoAvailable, setMapViewAutoAvailable] = useState<boolean>(false);

  const { navigationController, addListeners, removeListeners } = useNavigation();

  const [navigationInitialized, setNavigationInitialized] = useState(false);

  const onArrival = useCallback(
    (event: ArrivalEvent) => {
      if (event.isFinalDestination) {
        console.log('Final destination reached');
        navigationController.stopGuidance();
      } else {
        console.log('Continuing to the next destination');
        navigationController.continueToNextDestination();
        navigationController.startGuidance();
      }

      // showSnackbar('Arrived');
      console.log('Arrived');
    },
    [navigationController],
  );

  const onNavigationReady = useCallback(() => {
    console.log('onNavigationReady');
    setNavigationInitialized(true);
  }, []);

  const onNavigationDispose = useCallback(() => {
    navigationViewController?.setNavigationUIEnabled(false);
    setNavigationInitialized(false);
  }, [navigationViewController]);

  const onNavigationInitError = useCallback((errorCode: NavigationInitErrorCode) => {
    // showSnackbar(`Failed to initialize navigation errorCode: ${errorCode}`);
    console.log(`Failed to initialize navigation errorCode: ${errorCode}`);
  }, []);

  const onLocationChanged = useCallback((location: Location) => {
    console.log('onLocationChanged:', location);
  }, []);

  const onRawLocationChanged = useCallback((location: Location) => {
    console.log('onRawLocationChanged:', location);
  }, []);

  const onTurnByTurn = useCallback((turnByTurn: TurnByTurnEvent[]) => {
    console.log('onTurnByTurn:', turnByTurn);
  }, []);

  const onRemainingTimeOrDistanceChanged = useCallback(async () => {
    if (navigationController) {
      const currentTimeAndDistance = await navigationController.getCurrentTimeAndDistance();
      console.log(currentTimeAndDistance);
    }
    console.log('called onRemainingTimeOrDistanceChanged');
  }, [navigationController]);

  const onPromptVisibilityChanged = (visible: boolean) => {
    console.log('Prompt visibility changed to:', visible);
  };

  const onRouteStatusResult = useCallback((routeStatus: RouteStatus) => {
    switch (routeStatus) {
      case RouteStatus.OK:
        // showSnackbar('Route created');
        console.log('Route created');
        break;
      case RouteStatus.ROUTE_CANCELED:
        // showSnackbar('Error: Route Cancelled');
        console.log('Error: Route Cancelled');
        break;
      case RouteStatus.NO_ROUTE_FOUND:
        // showSnackbar('Error: No Route Found');
        console.log('Error: No Route Found');
        break;
      case RouteStatus.NETWORK_ERROR:
        // showSnackbar('Error: Network Error');
        console.log('Error: Network Error');
        break;
      case RouteStatus.LOCATION_DISABLED:
        // showSnackbar('Error: Location Disabled');
        console.log('Error: Location Disabled');
        break;
      case RouteStatus.LOCATION_UNKNOWN:
        // showSnackbar('Error: Location Unknown');
        console.log('Error: Location Unknown');
        break;
      case RouteStatus.DUPLICATE_WAYPOINTS_ERROR:
        // showSnackbar('Error: Consecutive duplicate waypoints are not allowed');
        console.log('Error: Consecutive duplicate waypoints are not allowed');
        break;
      default:
        console.log('routeStatus: ' + routeStatus);
        console.log('Error: Unknown Route Status');
      // showSnackbar('Error: Starting Guidance Error');
    }
  }, []);

  const navigationCallbacks: NavigationCallbacks = useMemo(
    () => ({
      // onRouteChanged: () => showSnackbar('Route Changed'),
      onRouteChanged: () => {
        console.log('Route changed');
      },
      onArrival,
      onNavigationReady,
      onNavigationInitError,
      onLocationChanged,
      onRawLocationChanged,
      // onTrafficUpdated: () => showSnackbar('Traffic Updated'),
      onTrafficUpdated: () => {
        console.log('Traffic updated');
      },
      onRouteStatusResult,
      // onStartGuidance: () => showSnackbar('Start Guidance'),
      onStartGuidance: () => {
        console.log('Guidance started');
      },
      onRemainingTimeOrDistanceChanged,
      onTurnByTurn,
    }),
    [
      onArrival,
      onNavigationReady,
      onNavigationInitError,
      onLocationChanged,
      onRawLocationChanged,
      onRouteStatusResult,
      onRemainingTimeOrDistanceChanged,
      onTurnByTurn,
    ],
  );

  const navigationAutoCallbacks: NavigationAutoCallbacks = useMemo(
    () => ({
      onCustomNavigationAutoEvent: (event: CustomNavigationAutoEvent) => {
        console.log('onCustomNavigationAutoEvent:', event);
      },
      onAutoScreenAvailabilityChanged: (available: boolean) => {
        console.log('onAutoScreenAvailabilityChanged:', available);
        setMapViewAutoAvailable(available);
      },
    }),
    [],
  );

  useEffect(() => {
    (async () => {
      const isAvailable = await mapViewAutoController.isAutoScreenAvailable();
      setMapViewAutoAvailable(isAvailable);
    })();
  }, [mapViewAutoController]);

  useEffect(() => {
    addListeners(navigationCallbacks);
    return () => {
      removeListeners(navigationCallbacks);
    };
  }, [navigationCallbacks, addListeners, removeListeners]);

  useEffect(() => {
    addAutoListener(navigationAutoCallbacks);
    return () => {
      removeAutoListeners(navigationAutoCallbacks);
    };
  }, [navigationAutoCallbacks, addAutoListener, removeAutoListeners]);

  const [isMapReady, setIsMapReady] = useState<boolean>(false);

  const initializeMapAndNavigation = useCallback(async () => {
    console.log('Map is ready, permissions approved, initializing navigator ...');
    try {
      await navigationController.init();
    } catch (error) {
      console.error('Error initializing navigator:', error);
      // showSnackbar('Error initializing navigator');
    }
  }, [navigationController]);

  useEffect(() => {
    if (isMapReady && !navigationInitialized && arePermissionsApproved) {
      initializeMapAndNavigation();
    }
  }, [isMapReady, navigationInitialized, initializeMapAndNavigation, arePermissionsApproved]);

  const onMapReady = useCallback(async () => {
    setIsMapReady(true);
  }, []);

  const onRecenterButtonClick = useCallback(() => {
    console.log('onRecenterButtonClick');
  }, []);

  const onShowNavControlsClick = useCallback(() => {
    setOverlayType(OverlayType.NavControls);
  }, [setOverlayType]);

  const onShowMapsControlsClick = useCallback(() => {
    setOverlayType(OverlayType.MapControls);
  }, [setOverlayType]);

  const onShowAutoMapsControlsClick = useCallback(() => {
    setOverlayType(OverlayType.AutoMapControls);
  }, [setOverlayType]);

  const navigationViewCallbacks: NavigationViewCallbacks = {
    onRecenterButtonClick,
    onPromptVisibilityChanged,
  };

  const mapViewCallbacks: MapViewCallbacks = useMemo(() => {
    return {
      onMapReady,
      onMarkerClick: (marker: Marker) => {
        console.log('onMarkerClick:', marker);
        // showSnackbar('Removing marker in 5 seconds');
        console.log('Removing marker in 5 seconds');
        setTimeout(() => {
          mapViewController?.removeMarker(marker.id);
        }, 5000);
      },
      onPolygonClick: (polygon: Polygon) => {
        console.log('onPolygonClick:', polygon);
        mapViewController?.removePolygon(polygon.id);
      },
      onCircleClick: (circle: Circle) => {
        console.log('onCircleClick:', circle);
        mapViewController?.removeCircle(circle.id);
      },
      onPolylineClick: (polyline: Polyline) => {
        console.log('onPolylineClick:', polyline);
        mapViewController?.removePolyline(polyline.id);
      },
      onMarkerInfoWindowTapped: (marker: Marker) => {
        console.log('onMarkerInfoWindowTapped:', marker);
      },
      onMapClick: (latLng: LatLng) => {
        console.log('onMapClick:', latLng);
      },
    };
  }, [mapViewController, onMapReady]);

  const closeOverlay = useCallback((): void => {
    setOverlayType(OverlayType.None);
  }, [setOverlayType]);

  // render
  if (!arePermissionsApproved) {
    return (
      <RequiredScreen
        isGrantedPermissions={arePermissionsApproved}
        onPressRequestPermissions={checkAndRequestPermissions}
      />
    );
  }
  return (
    <ThemedScreen
      contentContainerStyle={styles.container}
      title="Navigation Screen"
      onPressBack={() => {
        goBack();
      }}
    >
      <NavigationView
        style={styles.map_view}
        androidStylingOptions={{
          primaryDayModeThemeColor: '#0076a8',
          primaryNightModeThemeColor: '#3400a8',
          secondaryDayModeThemeColor: '#0076a8',
          secondaryNightModeThemeColor: '#3400a8',
          headerLargeManeuverIconColor: '#f65308',
          headerSmallManeuverIconColor: '#f65308',
          headerDistanceValueTextColor: '#f65308',
          headerInstructionsFirstRowTextSize: '18f',
        }}
        navigationViewCallbacks={navigationViewCallbacks}
        mapViewCallbacks={mapViewCallbacks}
        onMapViewControllerCreated={setMapViewController}
        onNavigationViewControllerCreated={setNavigationViewController}
      />

      {navigationViewController != null &&
        navigationController != null &&
        navigationInitialized && (
          <OverlayModal
            visible={overlayType === OverlayType.NavControls}
            closeOverlay={closeOverlay}
          >
            <NavigationControls
              navigationController={navigationController}
              navigationViewController={navigationViewController}
              getCameraPosition={mapViewController?.getCameraPosition}
              onNavigationDispose={onNavigationDispose}
            />
          </OverlayModal>
        )}

      {mapViewController != null && (
        <OverlayModal visible={overlayType === OverlayType.MapControls} closeOverlay={closeOverlay}>
          <MapsControls mapViewController={mapViewController} />
        </OverlayModal>
      )}

      {mapViewAutoAvailable && mapViewAutoController != null && (
        <OverlayModal
          visible={overlayType === OverlayType.AutoMapControls}
          closeOverlay={closeOverlay}
        >
          <MapsControls mapViewController={mapViewAutoController} />
        </OverlayModal>
      )}

      <View style={styles.controlButtons}>
        <Button
          title="Navigation"
          onPress={onShowNavControlsClick}
          disabled={!navigationInitialized}
        />
        <Button title="Maps" onPress={onShowMapsControlsClick} />
        {mapViewAutoAvailable && <Button title="Auto" onPress={onShowAutoMapsControlsClick} />}
      </View>
    </ThemedScreen>
  );
};

export default NavigationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  controlButtons: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    margin: 10,
  },
  map_view: {
    color: 'transparent',
    flex: 1,
  },
});
