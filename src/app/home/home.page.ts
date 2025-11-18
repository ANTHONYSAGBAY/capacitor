// ...existing code...
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { GeolocationService } from '../services/geolocation.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { DevicesService } from '../services/devices.service';
import { LocalNotificationsService } from '../services/local-notifications.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './home.page.html',
})
export class HomePage {
  latitude: number | null = null;
  longitude: number | null = null;
  photo: string | null = null;
  deviceId = '';

  constructor(
    private geoService: GeolocationService,
    private devicesService: DevicesService,
    private notifs: LocalNotificationsService
  ) {}

  async obtenerUbicacion() {
    try {
      const pos = await this.geoService.obtenerUbicacion();
      this.latitude = pos?.coords?.latitude ?? null;
      this.longitude = pos?.coords?.longitude ?? null;
    } catch {
      this.latitude = this.longitude = null;
    }
  }

  async onPrenderCamara() {
    try {
      const photo = await Camera.getPhoto({
        quality: 80,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      this.photo = photo?.dataUrl ?? null;
    } catch {
      this.photo = null;
    }
  }

  async obtenerId() {
    try {
      this.deviceId = await this.devicesService.getId();
    } catch {
      this.deviceId = '';
    }
  }

  async enviarNotif() {
    const ok = await this.notifs.notifySimple('Hola', 'Notificación de prueba');
    console.log('enviarNotif -> success:', ok);
  }
}
