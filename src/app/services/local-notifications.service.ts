// ...existing code...
import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

@Injectable({ providedIn: 'root' })
export class LocalNotificationsService {
  async notifySimple(title = 'Hola', body = 'Notificación de prueba'): Promise<boolean> {
    try {
      await LocalNotifications.schedule({
        notifications: [
          { id: Date.now(), title, body }
        ]
      });
      console.log('LocalNotifications: scheduled', { title, body });
      return true;
    } catch (err) {
      console.error('LocalNotifications schedule error:', err);
      return false;
    }
  }
}
// ...existing code...