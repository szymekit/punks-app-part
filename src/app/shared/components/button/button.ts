import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import {NgClass} from '@angular/common';

type Variant = 'primary' | 'tab' | 'token';

@Component({
  selector: 'app-button',
  standalone: true,
  templateUrl: './button.html',
  styleUrls: ['./button.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgClass
  ]
})
export class ButtonComponent {
  variant = input<Variant>('primary');
  disabled = input<boolean>(false);
  full = input<boolean>(false);
  token = input<boolean>(false);
}
