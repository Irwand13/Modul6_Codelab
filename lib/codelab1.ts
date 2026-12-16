// 1.1 IMPORT SECTION
import * as Notifications from 'expo-notifications';

// CODELAB 1: REPEATING DAILY ALARM TRIGGER
export async function scheduleDailyLunchReminder() {
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Tactical HQ Ration Alert',
      body: 'Operative lunch break starts now. Order field supplies before nodes close.',
      sound: true,
      data: { promoCode: 'TACTICAL99' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 12,
      minute: 0,
    },
  });
  console.log('Daily lunch reminder scheduled with ID:', id);
  return id;
}
