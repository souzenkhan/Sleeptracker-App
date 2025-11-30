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

  constructor(public sleepService: SleepService) {}

  addOvernight() {
    if (!this.bedtime || !this.waketime) return;

    const sleep = new OvernightSleepData(
      new Date(this.bedtime),
      new Date(this.waketime)
    );

    this.sleepService.logOvernightData(sleep);

    this.bedtime = '';
    this.waketime = '';
  }

  addSleepiness() {
    if (!this.sleepinessLevel || !this.sleepinessTime) return;

    const sleepiness = new StanfordSleepinessData(
      this.sleepinessLevel,
      new Date(this.sleepinessTime)
    );

    this.sleepService.logSleepinessData(sleepiness);

    this.sleepinessLevel = 0;
    this.sleepinessTime = '';
  }

  get allSleepData() {
    return SleepService.AllSleepData;
  }
}

