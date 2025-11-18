import { Injectable } from '@angular/core';
import { Device } from '@capacitor/device';

@Injectable({ providedIn: 'root' })
export class DevicesService {
  async getId(): Promise<string> {
    try {
      const res = await Device.getId();
      return res?.identifier ?? '';
    } catch {
      return '';
    }
  }
}
