import { Component, signal } from '@angular/core';
import { TicketsService } from '../../services/tickets-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tickets-component.html',
  styleUrls: ['./tickets-component.css']
})
export class TicketsComponent {

  tickets = signal<any[]>([]);
  filteredList: any[] = [];
  searchText: string = '';

  constructor(private service: TicketsService) {
    this.loadTickets();
  }

  loadTickets() {
  this.service.getTickets().subscribe(data => {
    this.tickets.set(data);
    this.filteredList = data;
  });
}

  filterTickets() {
    const text = this.searchText.trim().toLowerCase();

    if (!text) {
      this.filteredList = this.tickets();   
      return;
    }

    this.filteredList = this.tickets().filter(t =>
      t.shortDescription.toLowerCase().includes(text) ||
      t.description.toLowerCase().includes(text) ||
      t.status.toLowerCase().includes(text) ||
      t.severity.toLowerCase().includes(text)
    );
  }
}
