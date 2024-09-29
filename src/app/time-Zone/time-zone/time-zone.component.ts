import { Component } from '@angular/core';
import moment from 'moment';
import 'moment-timezone';

@Component({
  selector: 'app-time-zone',
  templateUrl: './time-zone.component.html',
  styleUrl: './time-zone.component.scss',
})
export class TimeZoneComponent {
  // selectedTimezone: string = 'Asia/Karachi'; // Default Pakistan timezone
  // selectedTime: string = ''; // Input time in HH:mm format
  // convertedTime: string = ''; // To show the converted time

  // timezones: string[] = [
  //   'America/New_York',
  //   'America/Los_Angeles',
  //   'Asia/Karachi',
  //   'Europe/London',
  //   // Add more timezones as needed
  // ];

  // updateTime() {
  //   this.convertTime(); // Update converted time when timezone changes
  // }

  // convertTime() {
  //   if (this.selectedTime) {
  //     const [hours, minutes] = this.selectedTime.split(':');
  //     const localTime = moment()
  //       .tz('Asia/Karachi')
  //       .set({ hour: +hours, minute: +minutes });
  //     this.convertedTime = localTime.tz(this.selectedTimezone).format('HH:mm');
  //   }
  // }

  // --------------------------------------For Date -----------------------------------------------
  // selectedTimezone: string = 'Asia/Karachi'; // Default Pakistan timezone
  // startDate: string = ''; // Input start date
  // endDate: string = ''; // Input end date
  // convertedStartDate: string = ''; // Converted start date according to the selected timezone
  // convertedEndDate: string = ''; // Converted end date according to the selected timezone

  // timezones: string[] = [
  //   'America/New_York',
  //   'America/Los_Angeles',
  //   'Asia/Karachi',
  //   'Europe/London',
  //   // Add more timezones as needed
  // ];

  // updateDates() {
  //   this.convertDates(); // Update converted dates when timezone or dates change
  // }

  // convertDates() {
  //   if (this.startDate && this.endDate) {
  //     // Convert both start and end dates to the selected timezone
  //     const startDateObject = new Date(this.startDate);
  //     const endDateObject = new Date(this.endDate);

  //     this.convertedStartDate = this.convertToTimeZone(
  //       startDateObject,
  //       this.selectedTimezone
  //     );
  //     this.convertedEndDate = this.convertToTimeZone(
  //       endDateObject,
  //       this.selectedTimezone
  //     );
  //   }
  // }

  // convertToTimeZone(date: Date, timeZone: string): string {
  //   // Format the date for the specific time zone
  //   return new Intl.DateTimeFormat('en-US', {
  //     year: 'numeric',
  //     month: '2-digit',
  //     day: '2-digit',
  //     hour: '2-digit',
  //     minute: '2-digit',
  //     timeZone: timeZone,
  //     hour12: false, // Optional: use 24-hour format
  //   }).format(date);
  // }

  selectedTimezone: string = 'Asia/Karachi'; // Default Pakistan timezone
  startTime: string = ''; // Input start time in HH:mm format
  endTime: string = ''; // Input end time in HH:mm format
  convertedStartTime: string = ''; // To show the converted start time
  convertedEndTime: string = ''; // To show the converted end time

  timezones: string[] = [
    'America/New_York',
    'America/Los_Angeles',
    'Asia/Karachi',
    'Europe/London',
    // Add more timezones as needed
  ];

  // Method to update the conversion when times or timezone change
  updateTimes() {
    this.convertTimes();
  }

  // Main method to convert start and end times
  convertTimes() {
    if (this.startTime) {
      const [startHours, startMinutes] = this.startTime.split(':');
      const localStartTime = this.createDateWithTime(
        +startHours,
        +startMinutes
      );

      this.convertedStartTime = this.convertToTimeZone(
        localStartTime,
        this.selectedTimezone
      );
    }

    if (this.endTime) {
      const [endHours, endMinutes] = this.endTime.split(':');
      const localEndTime = this.createDateWithTime(+endHours, +endMinutes);

      this.convertedEndTime = this.convertToTimeZone(
        localEndTime,
        this.selectedTimezone
      );
    }
  }

  // Helper method to create a Date object based on the provided time (for default timezone Asia/Karachi)
  createDateWithTime(hours: number, minutes: number): Date {
    const localDate = new Date();
    localDate.setHours(hours);
    localDate.setMinutes(minutes);
    localDate.setSeconds(0);
    localDate.setMilliseconds(0);
    return localDate;
  }

  // Method to convert the Date object to the selected time zone using Intl.DateTimeFormat
  convertToTimeZone(date: Date, timeZone: string): string {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: timeZone,
      hour12: false, // Optional: use 24-hour format
    }).format(date);
  }
}
