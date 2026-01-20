import { PermissionsAndroid, Platform } from 'react-native';

export const requestMediaPermission = async () => {
    if (Platform.OS !== 'android') return true;

    let permissions = [];

    if (Number(Platform.Version) >= 33) {
        permissions = [PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES];
    } else {
        permissions = [PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE];
    }

    try {
        const granted = await PermissionsAndroid.requestMultiple(permissions);
        const grantedStatus = granted[permissions[0]] === PermissionsAndroid.RESULTS.GRANTED;
        return grantedStatus;
    } catch (err) {
        return false;
    }
};