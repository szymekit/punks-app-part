import {Component, ChangeDetectionStrategy, input, output} from '@angular/core';
import {DecimalPipe} from '@angular/common';
import {SwapResponse} from "../../../core/models/swap.model";

@Component({
    selector: 'app-swap-summary-modal',
    templateUrl: './swap-summary-modal.html',
    styleUrls: ['./swap-summary-modal.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        DecimalPipe
    ]
})
export class SwapSummaryModalComponent {
    response = input<SwapResponse | null>();
    close = output<void>();
}
