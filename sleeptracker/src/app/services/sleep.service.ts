import { Injectable } from '@angular/core';
import { SleepData } from '../data/sleep-data';
import { OvernightSleepData } from '../data/overnight-sleep-data';
import { StanfordSleepinessData } from '../data/stanford-sleepiness-data';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class SleepService {
	private static LoadDefaultData:boolean = true;
	private static readonly OVERNIGHT_KEY = 'overnightData';
	private static readonly SLEEPINESS_KEY = 'sleepinessData';
	public static AllSleepData:SleepData[] = [];
	public static AllOvernightData:OvernightSleepData[] = [];
	public static AllSleepinessData:StanfordSleepinessData[] = [];

	constructor(private storage: Storage) {
		this.init();
	}

	private async init() {
		// Make sure storage is ready
		await this.storage.create();

		// Load anything previously saved
		await this.loadStoredData();

		// If there is no data yet, seed defaults once
		if (SleepService.LoadDefaultData && SleepService.AllSleepData.length === 0) {
		this.addDefaultData();
		await this.saveOvernightData();
		await this.saveSleepinessData();
		}

		SleepService.LoadDefaultData = false;
	}

	private addDefaultData() {
		var goToBed = new Date();
		goToBed.setDate(goToBed.getDate() - 1); //set to yesterday
		goToBed.setHours(1, 3, 0); //1:03am
		var wakeUp = new Date();
		wakeUp.setTime(goToBed.getTime() + 8 * 60 * 60 * 1000); //Sleep for exactly eight hours, waking up at 9:03am
		this.logOvernightData(new OvernightSleepData(goToBed, wakeUp)); // add that person was asleep 1am-9am yesterday
		var sleepinessDate = new Date();
		sleepinessDate.setDate(sleepinessDate.getDate() - 1); //set to yesterday
		sleepinessDate.setHours(14, 38, 0); //2:38pm
		this.logSleepinessData(new StanfordSleepinessData(4, sleepinessDate)); // add sleepiness at 2pm
		goToBed = new Date();
		goToBed.setDate(goToBed.getDate() - 1); //set to yesterday
		goToBed.setHours(23, 11, 0); //11:11pm
		wakeUp = new Date();
		wakeUp.setTime(goToBed.getTime() + 9 * 60 * 60 * 1000); //Sleep for exactly nine hours
		this.logOvernightData(new OvernightSleepData(goToBed, wakeUp));
	}

	public logOvernightData(sleepData:OvernightSleepData) {
		SleepService.AllSleepData.push(sleepData);
		SleepService.AllOvernightData.push(sleepData);

		this.saveOvernightData();
	}

	public logSleepinessData(sleepData:StanfordSleepinessData) {
		SleepService.AllSleepData.push(sleepData);
		SleepService.AllSleepinessData.push(sleepData);

		this.saveSleepinessData();
	}
	// Storing Overnight Sleep Data
	private async saveOvernightData() {
	try {
		const toStore = SleepService.AllOvernightData.map(o => ({
		sleepStart: o.getSleepStart(),
		sleepEnd: o.getSleepEnd()
		}));

		await this.storage.set(SleepService.OVERNIGHT_KEY, toStore);
	} catch (err) {
		console.error('Error saving overnight data', err);
	}
	}

	// Storing sleepiness

	private async saveSleepinessData() {
		try {
		const toStore = SleepService.AllSleepinessData.map((s: any) => ({
			loggedValue: s.value ?? s.sleepiness,
			loggedAt: s.loggedAt
		}));

		await this.storage.set(SleepService.SLEEPINESS_KEY, toStore);
		} catch (err) {
		console.error('Error saving sleepiness data', err);
		}
	}

	// Loading Overnight Sleep and Sleepiness from the DB

	private async loadStoredData() {
		try {
		const overnightRaw = await this.storage.get(SleepService.OVERNIGHT_KEY);
		const sleepinessRaw = await this.storage.get(SleepService.SLEEPINESS_KEY);

		SleepService.AllOvernightData = Array.isArray(overnightRaw)
			? overnightRaw.map((item: any) =>
			new OvernightSleepData(
			new Date(item.sleepStart),
			new Date(item.sleepEnd)
			)
			)
			: [];

		SleepService.AllSleepinessData = Array.isArray(sleepinessRaw)
			? sleepinessRaw.map((item: any) =>
				new StanfordSleepinessData(
				item.loggedValue,
				new Date(item.loggedAt)
				)
			)
			: [];

		SleepService.AllSleepData = [
			...SleepService.AllOvernightData,
			...SleepService.AllSleepinessData
		];
		} catch (err) {
		console.error('Error loading stored sleep data', err);
		}
	}

	public getAllOvernightData(): OvernightSleepData[] {
		return SleepService.AllOvernightData;
	}

	public getAllSleepinessData(): StanfordSleepinessData[] {
		return SleepService.AllSleepinessData;
	}

	public getAllSleepData(): SleepData[] {
		return SleepService.AllSleepData;
	}

	deleteEntry(entry: SleepData) {

		// Remove from AllSleepData
		SleepService.AllSleepData =
			SleepService.AllSleepData.filter(e => e !== entry);

		// Remove from specific list
		if (entry instanceof OvernightSleepData) {
			SleepService.AllOvernightData =
			SleepService.AllOvernightData.filter(e => e !== entry);
			this.saveOvernightData();
		}

		if (entry instanceof StanfordSleepinessData) {
			SleepService.AllSleepinessData =
			SleepService.AllSleepinessData.filter(e => e !== entry);
			this.saveSleepinessData();
		}
		}

		saveAll() {
			this.saveOvernightData();
			this.saveSleepinessData();
		}


	}