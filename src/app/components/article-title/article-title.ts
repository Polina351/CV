import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'app-article-title',
  imports: [],
  templateUrl: './article-title.html',
  styleUrl: './article-title.css',
})
export class ArticleTitle {

  title: InputSignal<string> = input<string>('title');
  isDark: InputSignal<boolean> = input<boolean>(false);
}
