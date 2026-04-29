import api from '../api';

const VAPID_PUBLIC_KEY = 'BDUh117kbxhLwwobXGAa5P65dObEDu2sLsK65ZlsVCxCyf17G8lRWs9iIDBScT_nuQRdaxNNCL5pRyh2vq9KA8g';

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export const registerPushNotifications = async () => {
  try {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      console.warn('Push messaging is not supported');
      return;
    }

    const registration = await navigator.serviceWorker.register('/sw.js');
    console.log('Service Worker registered');

    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
      });
      console.log('User is subscribed');
    }

    // Send subscription to server
    await api.staff.notifications.subscribePush(subscription);
    console.log('Push subscription saved on server');

  } catch (error) {
    console.error('Error registering push notifications:', error);
  }
};
