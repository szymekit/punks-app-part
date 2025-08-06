import {
    Component,
    ChangeDetectionStrategy,
    inject,
    input,
    output,
    computed,
} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ReactiveFormsModule, FormControl} from '@angular/forms';
import {MockTokenService} from "../../../core/services/mock-token.sercvice";
import {Token, TokenSymbol} from "../../../core/models/token.model";
import {toSignal} from "@angular/core/rxjs-interop";
import {map, startWith} from "rxjs";

@Component({
    selector: 'app-token-select-modal',
    standalone: true,
    templateUrl: './token-select-modal.html',
    styleUrls: ['./token-select-modal.scss'],
    imports: [CommonModule, ReactiveFormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TokenSelectModalComponent {
    opened = input<boolean>();
    select = output<TokenSymbol>();
    close = output<void>();

    private readonly tokens$ = inject(MockTokenService).list();

    searchCtrl = new FormControl<string>('', {nonNullable: true});

    private readonly tokensAll = toSignal(this.tokens$, {initialValue: []});

    private readonly search = toSignal(
        this.searchCtrl.valueChanges.pipe(
            startWith(this.searchCtrl.value),
            map(q => q.trim().toLowerCase())
        ),
        {initialValue: ''}
    );

    filtered = computed(() => {
        const q = this.search();
        const arr = this.tokensAll();
        if (!q) return arr;
        return arr.filter(t =>
            t.symbol.toLowerCase().includes(q) ||
            t.name.toLowerCase().includes(q)
        );
    });

    choose(token: Token) {
        this.select.emit(token.symbol);
    }
}
