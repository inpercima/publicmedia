import { Component, DOCUMENT, inject, signal, TemplateRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Title } from '@angular/platform-browser';
import { environment } from '../environments/environment';
import { DashboardComponent } from './features/dashboard/dashboard';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [DashboardComponent, MatButtonModule, MatDialogModule, MatToolbarModule],
})
export class App {
  #dialog = inject(MatDialog);
  #titleService = inject(Title);
  #document = inject<Document>(DOCUMENT);

  appname = signal('');

  constructor() {
    this.appname.set(environment.appname);
    this.#titleService.setTitle(this.appname());
    this.#document.body.classList.add(`${environment.theme}-theme`);
  }

  openDialog(ref: TemplateRef<Element>): void {
    this.#dialog.open(ref, {
      maxWidth: '800px',
    });
  }
}
