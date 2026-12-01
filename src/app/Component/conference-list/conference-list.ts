import { Component, inject } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';
import { Confservices } from '../../Services/confservices';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe, ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private readonly service = inject(Confservices);

  conferences = this.service.conferences;
  filteredConferences = this.service.filteredConferences;
  selectedConference = this.service.selectedConference;
  search = this.service.search;
  selectedId = this.service.selectedId;
  today = this.service.today;

  buttonColor(remaining: number): string {
    return this.service.buttonColor(remaining);
  }

  register(id: number): void {
    this.service.register(id);
  }
}