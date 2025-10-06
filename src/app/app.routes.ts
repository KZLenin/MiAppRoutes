import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => 
      import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'details',
    loadComponent: () =>
      import('./details/details.page').then(m => m.DetailsPage),
  },
  {
    path: 'info',
    loadComponent: () =>
      import('./info/info.page').then(m => m.InfoPage),
  },
];
