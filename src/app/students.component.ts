import { Component } from '@angular/core';

@Component({
  selector: 'students',
  standalone: false,
  template: `<h2>{{ getTitle() }} - {{ getCurrentDate() }}</h2>`
})
export class StudentsComponent {
  title: string = 'Students Component Works!';

  getTitle(): string {
    return this.title;
  }

  getCurrentDate(): string {
    return new Date().toDateString();
  }
}