import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { SleepService } from '../services/sleep.service';
import { OvernightSleepData } from '../data/overnight-sleep-data';
import { StanfordSleepinessData } from '../data/stanford-sleepiness-data';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonicModule, FormsModule, CommonModule],
})
export class HomePage {

  bedtime!: string;
  waketime!: string;
  sleepinessLevel!: number;
  sleepinessTime!: string;

  overnightError: string | null = null;
  sleepinessError: string | null = null;

    scaleValues = StanfordSleepinessData.ScaleValues
      .map((label, index) => {
      const emojis = [
        '',          
        '🌞',        
        '🙂',        
        '😐',       
        '😕',       
        '😴',       
        '🥱',     
        '💤'     
      ];

      return {
        index,
        label,
        emoji: emojis[index] || ''
      };
    })
    .filter(item => item.index !== 0);


  constructor(public sleepService: SleepService) {}

  addOvernight() {
    this.overnightError = null; // clear previous error

    if (!this.bedtime || !this.waketime) {
      this.overnightError = 'Please select both a bedtime and a wake time.';
      return;
    }

    const start = new Date(this.bedtime);
    const end = new Date(this.waketime);
    const now = new Date();

    // Prevent future time
    if (start > now || end > now) {
      this.overnightError = 'You cannot log sleep for a time in the future.';
      return;
    }

    // Prevent wake time before sleep time
    if (end <= start) {
      this.overnightError = 'Wake time must be after your bedtime.';
      return;
    }

    const sleep = new OvernightSleepData(start, end);
    this.sleepService.logOvernightData(sleep);

    this.bedtime = '';
    this.waketime = '';
  }

  addSleepiness() {
    this.sleepinessError = null; // clear previous error

    if (!this.sleepinessLevel || !this.sleepinessTime) {
      this.sleepinessError = 'Please select a sleepiness level and time.';
      return;
    }

    const loggedTime = new Date(this.sleepinessTime);
    const now = new Date();

    if (loggedTime > now) {
      this.sleepinessError = 'You cannot log sleepiness for a future time.';
      return;
    }

    const sleepiness = new StanfordSleepinessData(
      this.sleepinessLevel,
      loggedTime
    );

    this.sleepService.logSleepinessData(sleepiness);

    this.sleepinessLevel = 0;
    this.sleepinessTime = '';
  }


  get allSleepData() {
    return SleepService.AllSleepData;
  }
}

