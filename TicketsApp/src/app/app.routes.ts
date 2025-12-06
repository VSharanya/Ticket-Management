import { Routes } from '@angular/router';
import { TicketsComponent } from './components/tickets-component/tickets-component';

export const routes: Routes = [
  { path: 'components/tickets-component', component: TicketsComponent },
  { path: '', redirectTo: 'components/tickets-component', pathMatch: 'full'}
];
