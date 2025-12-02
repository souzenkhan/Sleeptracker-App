import { SleepData } from './sleep-data';

export class OvernightSleepData extends SleepData {
	private sleepStart:Date;
	private sleepEnd:Date;

	constructor(sleepStart:Date, sleepEnd:Date) {
		super();
		if (sleepEnd <= sleepStart) {
			sleepEnd = new Date(sleepEnd.getTime() + 24 * 60 * 60 * 1000);
		}
		this.sleepStart = sleepStart;
		this.sleepEnd = sleepEnd;
	}
	
	getSleepStart(): Date {
		return this.sleepStart;
	}

	getSleepEnd(): Date {
		return this.sleepEnd;
	}


	override summaryString():string {
		var sleepStart_ms = this.sleepStart.getTime();
		var sleepEnd_ms = this.sleepEnd.getTime();

		// Calculate difference in milliseconds
		var difference_ms = sleepEnd_ms - sleepStart_ms;
		    
		// Convert to hours and minutes
		return Math.floor(difference_ms / (1000*60*60)) + " hours, " + Math.floor(difference_ms / (1000*60) % 60) + " minutes.";
	}

	override dateString(): string {

	const hour = this.sleepStart.getHours();
	const dateFormatted = this.sleepStart.toLocaleDateString('en-US', {
		weekday: 'long',
		month: 'long',
		day: 'numeric'
	});

	// If log was made between (6pm - 4am), indicate that it was made during night time
	if (hour >= 18 || hour < 4) {
		return "Night of " + dateFormatted;
	}

	// Otherwise, indicate that log was made during day time
	return "Day of " + dateFormatted;
	}


	setSleepStart(date: Date) {
		this.sleepStart = date;
	}

	setSleepEnd(date: Date) {
		this.sleepEnd = date;
	}

}
