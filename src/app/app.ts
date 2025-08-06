import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {SwapFormComponent} from './features/swap/swap-form/swap-form';

@Component({
  selector: 'app-root',
  imports: [SwapFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-swap-app');
}
