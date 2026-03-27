import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import BASE_URL from '../utils/apiConfig'; 

export async function registerForPushNotificationsAsync(username) {
  try {
    let token;

    if (!Device.isDevice) {
      alert("Must use physical device for Push Notifications");
      return;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Notification permission not granted");
      return;
    }

   const tokenResponse = await Notifications.getExpoPushTokenAsync({
  projectId: "d7586374-00af-4283-a877-01ee1754f906",
});

    token = tokenResponse.data;

    console.log("Expo Push Token:", token);

    if (token && username) {
      await fetch(`${BASE_URL}/Maintenance/update-push-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          pushToken: token,
        }),
      });
    } else {
      console.log("Skipping token save ❌");
    }

    return token;
  } catch (error) {
    console.log("Push registration error:", error);
  }
}