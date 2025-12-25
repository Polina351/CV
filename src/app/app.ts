import { Component } from '@angular/core';
import { Photo } from './components/photo/photo';
import { Contact } from './components/contact/contact';
import { Education } from './components/education/education';
import { Skills } from './components/skills/skills';
import { Languages } from './components/languages/languages';
import { NameHeader } from './components/name-header/name-header';
import { Profile } from './components/profile/profile';
import { WorkExperience } from './components/work-experience/work-experience';
import {Portfolio} from './components/portfolio/portfolio';

@Component({
  selector: 'app-root',
  imports: [Photo, Contact, Education, Skills, Languages, NameHeader, Profile, WorkExperience, Portfolio],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'CV';
}
