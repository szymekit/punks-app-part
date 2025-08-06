import {
  Component,
  ChangeDetectionStrategy,
  input,
  computed,
  OnInit, output,
} from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import {Token, TokenSymbol} from '../../../core/models/token.model';
import {NgClass} from '@angular/common';

@Component({
  selector: 'app-token-amount-input',
  templateUrl: './token-amount-input.html',
  styleUrls: ['./token-amount-input.scss'],
  imports: [ReactiveFormsModule, NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TokenAmountInputComponent implements OnInit {
  control = input.required<FormControl<number | null>>();
  token = input<TokenSymbol | null>();
  label = input<string>();
  selectToken = output<void>();

  error = computed(() => {
    const c = this.control();
    return c?.invalid && (c.touched || c.dirty);
  });

  ngOnInit(): void {
    const c = this.control();
    if (c && c.validator == null) {
      c.addValidators([
        Validators.required,
        Validators.min(0.000001),
      ]);
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    const allowedKeys = [
      'Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete',
      'Home', 'End', '.',
    ];

    const isCtrlCombo = event.ctrlKey && ['a', 'c', 'v', 'x'].includes(event.key.toLowerCase());
    const isDigit = /^\d$/.test(event.key);

    if (!isDigit && !allowedKeys.includes(event.key) && !isCtrlCombo) {
      event.preventDefault();
    }

    if (event.key === '.' && (event.target as HTMLInputElement).value.includes('.')) {
      event.preventDefault();
    }
  }

  onPaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text') ?? '';
    if (!/^\d*\.?\d*$/.test(pasted)) {
      event.preventDefault();
    }
  }
}
