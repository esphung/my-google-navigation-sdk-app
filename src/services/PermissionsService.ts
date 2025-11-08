import type { Permission, PermissionStatus } from 'react-native-permissions';
import { PERMISSIONS, RESULTS, requestMultiple, openSettings } from 'react-native-permissions';

const permissionsMap: Record<string, Permission> = {
  location: PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
};

export default class PermissionsService {
  static accessFineLocationPermission: Permission = PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

  private static statuses: Partial<Record<Permission, PermissionStatus | undefined>> = {
    [PermissionsService.accessFineLocationPermission]: undefined,
  };

  static permissionsGranted(permissions: Permission[]) {
    return permissions.every((permission) => {
      const status = this.statuses[permission];
      return status === RESULTS.GRANTED;
    });
  }

  static async requestPermissions(
    permissions: Permission[],
  ): Promise<Partial<Record<Permission, PermissionStatus>>> {
    // Check if all permissions are already granted
    const allGranted = this.permissionsGranted(permissions);
    if (allGranted) {
      const result: Partial<Record<Permission, PermissionStatus>> = {};
      permissions.forEach((permission) => {
        result[permission] = RESULTS.GRANTED;
      });
      return result;
    }

    // Request permissions
    const result: Record<Permission, PermissionStatus> = await requestMultiple(permissions);

    const entries = Object.entries(result);
    for (const [permission, status] of entries) {
      const mapped = permissionsMap[permission];
      if (mapped) this.statuses[mapped] = status;
    }

    return result;
  }

  static async openAppSettings() {
    // Open the app settings to allow the user to enable permissions
    // Implementation depends on the platform and libraries used
    await openSettings().catch(() => {
      console.warn('Cannot open settings');
    });
  }
}
