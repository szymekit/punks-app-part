import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/swap/swap-form/swap-form')
      .then(c => c.SwapFormComponent),
  },
];
