import { Routes } from '@angular/router';
import { Accounts } from './accounts/accounts';

export const routes: Routes = [
  {
    path: 'accounts',
    component: Accounts
  },
  {
    path: '',
    redirectTo: 'accounts',
    pathMatch: 'full'
  }
];