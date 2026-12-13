import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../Dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
      '(click)': 'ask()'
  }
})
export class AppConfirm {
  // Input for directive
  message = input.required<string>({
    alias: 'appConfirm',
    
  });

  // Output for confirming directive

  confirmed = output<void>();

  // Output for directive using MatDialog
  private dialog = inject(MatDialog);

  ask(): void {
    this.dialog
    .open(ConfirmDialog, {
      data: {
        message: this.message()
      }
    })
    .afterClosed()
    .subscribe((ok) => {
      if (ok) this.confirmed.emit();
    })
  }
  
}
