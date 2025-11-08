import React, { useCallback, useEffect } from 'react';
import type { PermissionStatus } from 'react-native-permissions';
import { RESULTS } from 'react-native-permissions';
import PermissionsService from '../services/PermissionsService';
import { Alert } from 'react-native';

const useLocationPermissions = () => {
  const [arePermissionsApproved, setArePermissionsApproved] = React.useState(false);
  const [status, setStatus] = React.useState<PermissionStatus>();

  const showPromptToOpenSettings = useCallback(() => {
    Alert.alert(
      'Permissions Required',
      'Location permissions are needed to proceed with the app. Please enable them in the app settings.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Open Settings',
          onPress: () => {
            PermissionsService.openAppSettings();
          },
        },
      ],
      { cancelable: true },
    );
  }, []);

  const checkAndRequestPermissions = useCallback(async () => {
    const permissionsToRequest = [PermissionsService.accessFineLocationPermission];
    const result = await PermissionsService.requestPermissions(permissionsToRequest);
    const newStatus = result[PermissionsService.accessFineLocationPermission];
    setStatus(newStatus);
    setArePermissionsApproved(newStatus === RESULTS.GRANTED);
    if (newStatus === RESULTS.BLOCKED || newStatus === RESULTS.DENIED) {
      // Ask the user to enable permissions in the app settings
      showPromptToOpenSettings();
    }
  }, [showPromptToOpenSettings]);

  useEffect(
    () => {
      checkAndRequestPermissions();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return { arePermissionsApproved, checkAndRequestPermissions, status };
};

export default useLocationPermissions;
