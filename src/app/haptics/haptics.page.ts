import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-haptics',
  templateUrl: './haptics.page.html',
  styleUrls: ['./haptics.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
  ],
})
export class HapticsPage {
  pushUpCount: number = 0;
  Math = Math;

  constructor() {
    this.loadSavedCount();
  }

  // Add one push-up with haptic feedback
  async addPushUp() {
    this.pushUpCount++;
    
    if (this.pushUpCount % 10 === 0) {
      await this.fireImpact(ImpactStyle.Medium);
      await this.successNotification();
    } else {
      await this.fireImpact(ImpactStyle.Light);
    }
    
    this.saveCount();
  }

  // Reset counter with heavy haptic
  async resetCounter() {
    if (this.pushUpCount > 0) {
      await this.fireImpact(ImpactStyle.Heavy);
      await this.fireVibrate(500);
      this.pushUpCount = 0;
      this.saveCount();
    }
  }

  // Save count to localStorage
  private saveCount() {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('pushUpCount', this.pushUpCount.toString());
    }
  }

  // Load saved count from localStorage
  private loadSavedCount() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('pushUpCount');
      if (saved) {
        this.pushUpCount = parseInt(saved, 10);
      }
    }
  }


  // HAPTICS METHODS
  async fireImpact(style: ImpactStyle) {
    try {
      await Haptics.impact({ style });
    } catch (error) {
      console.log('Haptics not available', error);
    }
  }

  async fireVibrate(duration: number) {
    try {
      await Haptics.vibrate({ duration });
    } catch (error) {
      console.log('Vibration not available', error);
    }
  }

  async successNotification() {
    try {
      await Haptics.notification({ type: NotificationType.Success });
    } catch (error) {
      console.log('Notification haptic not available', error);
    }
  }
}