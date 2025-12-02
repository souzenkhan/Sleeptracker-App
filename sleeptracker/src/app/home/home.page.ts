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

  editingEntry: any = null;

  editSleepinessLevel!: number;
  editSleepinessTime!: string;
  editBedtime!: string;
  editWakeTime!: string;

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

  // adding overnight log 
  addOvernight() {
    this.overnightError = null;

    if (!this.bedtime || !this.waketime) {
      this.overnightError = 'Please select both a bedtime and a wake time.';
      return;
    }

    const start = new Date(this.bedtime);
    const end = new Date(this.waketime);
    const now = new Date();

    if (start > now || end > now) {
      this.overnightError = 'You cannot log sleep for a time in the future.';
      return;
    }

    if (end <= start) {
      this.overnightError = 'Wake time must be after your bedtime.';
      return;
    }

    const sleep = new OvernightSleepData(start, end);
    this.sleepService.logOvernightData(sleep);

    this.bedtime = '';
    this.waketime = '';
  }

  // adding sleepiness log
  addSleepiness() {
    this.sleepinessError = null;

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

  //deleting entries
  deleteEntry(entry: any) {
    this.sleepService.deleteEntry(entry);
  }

  // Editing section
  editEntry(entry: any) {
    this.editingEntry = entry;

    // Edit sleepiness
    if (entry instanceof StanfordSleepinessData) {
      this.editSleepinessLevel = entry.value;
      this.editSleepinessTime = this.toLocalInput(entry.loggedAt);
    }

    // Edit overnight
    if (entry instanceof OvernightSleepData) {
      this.editBedtime = this.toLocalInput(entry.getSleepStart());
      this.editWakeTime = this.toLocalInput(entry.getSleepEnd());
    }
  }

  cancelEdit() {
    this.editingEntry = null;
    this.overnightError = null;
    this.sleepinessError = null;
  }

  // saving edit changes
  saveEdit() {

    const now = new Date();
    this.overnightError = null;
    this.sleepinessError = null;

    // saving the sleepiness level
    if (this.editingEntry instanceof StanfordSleepinessData) {

      const time = new Date(this.editSleepinessTime);

      if (isNaN(time.getTime())) {
        this.sleepinessError = "Invalid time.";
        return;
      }

      if (this.editSleepinessLevel < 1 || this.editSleepinessLevel > 7) {
        this.sleepinessError = "Value must be between 1 and 7.";
        return;
      }

      if (time > now) {
        this.sleepinessError = "Selecting a future time is not allowed.";
        return;
      }

      this.editingEntry.setValue(this.editSleepinessLevel);
      this.editingEntry.loggedAt = time;
    }

    // saving overnight log
    if (this.editingEntry instanceof OvernightSleepData) {

      const start = new Date(this.editBedtime);
      const end = new Date(this.editWakeTime);

      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        this.overnightError = "Invalid time.";
        return;
      }

      if (start > now || end > now) {
        this.overnightError = "You cannot save future sleep.";
        return;
      }

      if (end <= start) {
        this.overnightError = "Wake time must be after bedtime.";
        return;
      }

      this.editingEntry.setSleepStart(start);
      this.editingEntry.setSleepEnd(end);
    }

    this.sleepService.saveAll();
    this.editingEntry = null;
  }

  // Local date-time conversion (to reflect accurate Day or Night indication in log history)
  toLocalInput(date: Date): string {
    const tzOffset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - tzOffset).toISOString().slice(0, 16);
  }

  get allSleepData() {
    return SleepService.AllSleepData;
  }
}
