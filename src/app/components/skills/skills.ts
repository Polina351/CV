import { Component } from '@angular/core';
import {ArticleTitle} from '../article-title/article-title';

@Component({
  selector: 'app-skills',
  imports: [
    ArticleTitle
  ],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skills: string[] = ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Git / GitLab / GitHub', 'Figma', 'Angular', 'RxJS', 'NgRx', 'REST API', 'Jest', 'Webpack'];
}
