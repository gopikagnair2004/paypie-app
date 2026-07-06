import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell';
import { Dashboard } from './features/dashboard/dashboard';
import { MonthlyBudget } from './features/monthly-budget/monthly-budget';
import { Templates } from './features/templates/templates';
import { Reports } from './features/reports/reports';
import { Settings } from './features/settings/settings';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'monthly-budget', component: MonthlyBudget },
      { path: 'templates', component: Templates },
      { path: 'reports', component: Reports },
      { path: 'settings', component: Settings }
    ]
  }
];
