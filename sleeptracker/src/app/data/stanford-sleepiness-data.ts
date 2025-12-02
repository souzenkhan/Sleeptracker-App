/* from the Stanford Sleepiness Scale */
/* https://web.stanford.edu/~dement/sss.html */

import { SleepData } from './sleep-data';

export class StanfordSleepinessData extends SleepData {
	public static ScaleValues = [undefined,//Sleepiness scale starts at 1
	'Feeling active, vital, alert, or wide awake', //1
	'Functioning at high levels, but not at peak; able to concentrate', //2
	'Awake, but relaxed; responsive but not fully alert', //3
	'Somewhat foggy, let down', //4
	'Foggy; losing interest in remaining awake; slowed down', //5
	'Sleepy, woozy, fighting sleep; prefer to lie down', //6
	'No longer fighting sleep, sleep onset soon; having dream-like thoughts']; //7

	private loggedValue:number;

	constructor(loggedValue:number, loggedAt:Date = new Date()) {
		super();
		this.loggedValue = loggedValue;
		this.loggedAt = loggedAt;
	}

	get value(): number {
    	return this.loggedValue;
  	}

  	get description(): string {
		return StanfordSleepinessData.ScaleValues[this.loggedValue] ?? 'Unknown sleepiness level';
	}


	override summaryString():string {
		return this.loggedValue + ": " + StanfordSleepinessData.ScaleValues[this.loggedValue];
	}

	setValue(value: number) {
	if (value >= 1 && value <= 7) {
		this.loggedValue = value;
	}
	}

	override dateString(): string {

		const hour = this.loggedAt.getHours();
		const dateFormatted = this.loggedAt.toLocaleDateString('en-US', {
			weekday: 'long',
			month: 'long',
			day: 'numeric'
		});

		// Night time is evening or early morning
		if (hour >= 18 || hour < 4) {
			return "Night of " + dateFormatted;
		}
		// any other time is considered day time 
		return "Day of " + dateFormatted;
		}



}
