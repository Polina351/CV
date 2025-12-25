import { Component } from '@angular/core';
import {ArticleTitle} from '../article-title/article-title';

@Component({
  selector: 'app-profile',
  imports: [
    ArticleTitle
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  text:string = 'I am a Frontend Developer with 1+ years of total experience, including 6 months of commercial Angular development and additional experience in startup projects.\n' +
    '  Skilled in Agile methodologies including Scrum and Kanban. Proficient at reading, analyzing, and efficiently working with existing codebases and legacy code, enabling quick integration into new projects and finding optimal solutions. Experienced in working with technical documentation and able to quickly locate and apply relevant information.';
}
