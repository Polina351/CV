import { Component } from '@angular/core';

@Component({
  selector: 'app-name-header',
  imports: [],
  templateUrl: './name-header.html',
  styleUrl: './name-header.css',
})
export class NameHeader {
  firstName: string = 'Polina';
  lastName: string = 'Deniskina';
  jobTitle: string = 'Frontnend Developer / Angular'
}
