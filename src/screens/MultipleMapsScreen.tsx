import React, { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { Button, View } from 'react-native';
import PagerView, { type PagerViewOnPageSelectedEvent } from 'react-native-pager-view';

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
  type NavigationCallbacks,
  type NavigationViewCallbacks,
  type NavigationViewController,
  type Polygon,
  type Polyline,
  useNavigation,
  MapView,
} from '@googlemaps/react-native-navigation-sdk';
import NavigationControls from '../components/NavigationControls';
import MapsControls from '../components/MapControls';
import OverlayModal from '../components/OverlayModal';
import { styles } from '../styles/styles';
import useLocationPermissions from '../hooks/useLocationPermissions';
import ThemedScreen from '../components/ThemedScreen';
import { useNavigation as useReactNavigation } from '@react-navigation/native';
import RequiredScreen from './RequiredScreen';

enum OverlayType {
  None = 'None',
  NavControls = 'NavControls',
  MapControls1 = 'MapControls1',
  MapControls2 = 'MapControls2',
}

const MultipleMapsScreen = () => {
  const { arePermissionsApproved, checkAndRequestPermissions } = useLocationPermissions();
  const [mapsVisible, setMapsVisible] = useState(true);
  const [overlayType, setOverlayType] = useState<OverlayType>(OverlayType.None);
  const [mapViewController1, setMapViewController1] = useState<MapViewController | null>(null);
  const [mapViewController2, setMapViewController2] = useState<MapViewController | null>(null);
  const [navigationViewController1, setNavigationViewController1] =
    useState<NavigationViewController | null>(null);
  const [navigationInitialized, setNavigationInitialized] = useState(false);
  const pagerRef = useRef<PagerView | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const { navigationController, addListeners, removeListeners } = useNavigation();
  const { goBack } = useReactNavigation();

  useEffect(() => {
    console.log('mapViewController1 changed', mapViewController1);
  }, [mapViewController1]);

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
      console.log('onArrival: ', event);
    },
    [navigationController],
  );

  const onNavigationReady = useCallback(async () => {
    if (navigationViewController1 != null) {
      await navigationViewController1.setNavigationUIEnabled(true);
      console.log('onNavigationReady');
      setNavigationInitialized(true);
    }
  }, [navigationViewController1]);

  const onNavigationDispose = useCallback(async () => {
    await navigationViewController1?.setNavigationUIEnabled(false);
    setNavigationInitialized(false);
  }, [navigationViewController1]);

  const onNavigationInitError = useCallback((errorCode: NavigationInitErrorCode) => {
    // showSnackbar(`Failed to initialize navigation errorCode: ${errorCode}`);
    console.log(`Failed to initialize navigation errorCode: ${errorCode}`);
  }, []);

  const onLocationChanged = useCallback((location: Location) => {
    console.log('onLocationChanged: ', location);
  }, []);

  const onRawLocationChanged = useCallback((location: Location) => {
    console.log('onRawLocationChanged: ', location);
  }, []);

  const onRemainingTimeOrDistanceChanged = useCallback(async () => {
    const currentTimeAndDistance = await navigationController.getCurrentTimeAndDistance();

    console.log('onRemainingTimeOrDistanceChanged', currentTimeAndDistance);
  }, [navigationController]);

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
    }),
    [
      onArrival,
      onNavigationReady,
      onNavigationInitError,
      onLocationChanged,
      onRawLocationChanged,
      onRouteStatusResult,
      onRemainingTimeOrDistanceChanged,
    ],
  );

  useEffect(() => {
    addListeners(navigationCallbacks);
    return () => {
      removeListeners(navigationCallbacks);
    };
  }, [navigationCallbacks, addListeners, removeListeners]);

  const onMap1Ready = useCallback(async () => {
    console.log('Map is ready, initializing navigator...');
    try {
      await navigationController.init();
    } catch (error) {
      console.error('Error initializing navigator', error);
      // showSnackbar('Error initializing navigator');
    }
  }, [navigationController]);

  const onRecenterButtonClick = useCallback(() => {
    console.log('onRecenterButtonClick');
  }, []);

  const onShowNavControlsClick = () => {
    setOverlayType(OverlayType.NavControls);
  };

  const onShowMapsControlsClick1 = () => {
    setOverlayType(OverlayType.MapControls1);
  };

  const onShowMapsControlsClick2 = () => {
    setOverlayType(OverlayType.MapControls2);
  };

  const navigationViewCallbacks: NavigationViewCallbacks = useMemo(
    () => ({
      onRecenterButtonClick,
    }),
    [onRecenterButtonClick],
  );

  const mapViewCallbacks1: MapViewCallbacks = useMemo(
    () => ({
      onMapReady: onMap1Ready,
      onMarkerClick: (marker: Marker) => {
        console.log('Map 1, onMarkerClick:', marker);
        mapViewController1?.removeMarker(marker.id);
      },
      onPolygonClick: (polygon: Polygon) => {
        console.log('Map 1, onPolygonClick:', polygon);
        mapViewController1?.removePolygon(polygon.id);
      },
      onCircleClick: (circle: Circle) => {
        console.log('Map 1, onCircleClick:', circle);
        mapViewController1?.removeCircle(circle.id);
      },
      onPolylineClick: (polyline: Polyline) => {
        console.log('Map 1, onPolylineClick:', polyline);
        mapViewController1?.removePolyline(polyline.id);
      },
      onMarkerInfoWindowTapped: (marker: Marker) => {
        console.log('Map 1, onMarkerInfoWindowTapped:', marker);
      },
      onMapClick: (latLng: LatLng) => {
        console.log('Map 1, onMapClick:', latLng);
      },
    }),
    [mapViewController1, onMap1Ready],
  );

  const mapViewCallbacks2: MapViewCallbacks = useMemo(
    () => ({
      onMarkerClick: (marker: Marker) => {
        console.log('Map 2, onMarkerClick: ', marker);
        mapViewController2?.removeMarker(marker.id);
      },
      onPolygonClick: (polygon: Polygon) => {
        console.log('Map 2, onPolygonClick: ', polygon);
        mapViewController2?.removePolygon(polygon.id);
      },
      onCircleClick: (circle: Circle) => {
        console.log('Map 2, onCircleClick: ', circle);
        mapViewController2?.removeCircle(circle.id);
      },
      onPolylineClick: (polyline: Polyline) => {
        console.log('Map 2, onPolylineClick: ', polyline);
        mapViewController2?.removePolyline(polyline.id);
      },
      onMarkerInfoWindowTapped: (marker: Marker) => {
        console.log('Map 2, onMarkerInfoWindowTapped: ', marker);
      },
      onMapClick: (latLng: LatLng) => {
        console.log('Map 2, onMapClick: ', latLng);
      },
    }),
    [mapViewController2],
  );

  const closeOverlay = (): void => {
    setOverlayType(OverlayType.None);
  };

  const handlePageSelected = useCallback((event: PagerViewOnPageSelectedEvent) => {
    setCurrentPage(event.nativeEvent.position);
  }, []);

  const goToPage = useCallback((pageIndex: number) => {
    setCurrentPage(pageIndex);
    pagerRef.current?.setPage(pageIndex);
  }, []);

  return arePermissionsApproved ? (
    <ThemedScreen
      contentContainerStyle={styles.container}
      title="Multiple Maps Screen"
      onPressBack={() => {
        goBack();
      }}
    >
      <Button
        title={mapsVisible ? 'Hide maps' : 'Show maps'}
        onPress={() => setMapsVisible((v) => !v)}
      />

      {mapsVisible && (
        <React.Fragment>
          <View style={styles.pagerButtons}>
            <Button
              title="Navigation page"
              onPress={() => goToPage(0)}
              disabled={currentPage === 0}
            />
            <Button title="Map page" onPress={() => goToPage(1)} disabled={currentPage === 1} />
          </View>
          <PagerView
            ref={pagerRef}
            style={{ flex: 1 }}
            initialPage={currentPage}
            onPageSelected={handlePageSelected}
          >
            {/* Page 1: NavigationView */}
            <View key="1" style={{ flex: 1 }}>
              <NavigationView
                key="navigationView1"
                style={{ flex: 1 }}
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
                iOSStylingOptions={{
                  navigationHeaderPrimaryBackgroundColor: '#0076a8',
                  navigationHeaderPrimaryBackgroundColorNightMode: '#3400a8',
                  navigationHeaderSecondaryBackgroundColor: '#0076a8',
                  navigationHeaderSecondaryBackgroundColorNightMode: '#3400a8',
                  navigationHeaderDistanceValueTextColor: '#f65308',
                }}
                navigationViewCallbacks={navigationViewCallbacks}
                mapViewCallbacks={mapViewCallbacks1}
                onMapViewControllerCreated={setMapViewController1}
                onNavigationViewControllerCreated={setNavigationViewController1}
              />
              <View style={styles.controlButtons}>
                <Button
                  title="Nav (Map 1)"
                  onPress={onShowNavControlsClick}
                  disabled={!navigationInitialized}
                />
                <Button title="Map 1" onPress={onShowMapsControlsClick1} />
              </View>
            </View>
            {/* Page 2: MapView */}
            <View key="2" style={{ flex: 1 }}>
              <MapView
                style={{ flex: 1 }}
                mapViewCallbacks={mapViewCallbacks2}
                onMapViewControllerCreated={setMapViewController2}
              />
              {currentPage === 1 && (
                <View style={styles.controlButtons}>
                  <Button title="Map 2" onPress={onShowMapsControlsClick2} />
                </View>
              )}
            </View>
          </PagerView>

          {/* Overlays and controls remain outside PagerView */}
          {navigationViewController1 != null &&
            navigationController != null &&
            navigationInitialized && (
              <OverlayModal
                visible={overlayType === OverlayType.NavControls}
                closeOverlay={closeOverlay}
              >
                <NavigationControls
                  navigationController={navigationController}
                  navigationViewController={navigationViewController1}
                  getCameraPosition={mapViewController1?.getCameraPosition}
                  onNavigationDispose={onNavigationDispose}
                />
              </OverlayModal>
            )}

          {mapViewController1 != null && (
            <OverlayModal
              visible={overlayType === OverlayType.MapControls1}
              closeOverlay={closeOverlay}
            >
              <MapsControls mapViewController={mapViewController1} />
            </OverlayModal>
          )}

          {mapViewController2 != null && (
            <OverlayModal
              visible={overlayType === OverlayType.MapControls2}
              closeOverlay={closeOverlay}
            >
              <MapsControls mapViewController={mapViewController2} />
            </OverlayModal>
          )}
        </React.Fragment>
      )}
    </ThemedScreen>
  ) : (
    <RequiredScreen
      isGrantedPermissions={arePermissionsApproved}
      onPressRequestPermissions={checkAndRequestPermissions}
    />
  );
};

export default MultipleMapsScreen;
