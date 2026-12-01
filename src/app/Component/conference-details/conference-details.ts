import { Component, computed, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../Models/conference.model';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  conference = input.required<Conference>();
  registered = output<number>();

  remaining = computed(
    () => this.conference().maxParticipants - this.conference().nbParticipants
  );

  buttonColor = computed(() => {
    const r = this.remaining();
    return r === 0 ? 'red' : r < 10 ? 'orange' : 'green';
  });

  onRegister(): void {
    this.registered.emit(this.conference().id);
  }
}