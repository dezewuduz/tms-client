import { Component } from '@angular/core';

@Component({
  selector: 'tms-unauthorized',
  standalone: true,
  template: `<h2>Access Denied</h2><p>You don't have permission to view this page.</p>`,
})
export class Unauthorized {}