import { Component } from '@angular/core';
import {ArticleTitle} from '../article-title/article-title';
import {PhoneIcon} from '../../icons/phone-icon/phone-icon';
import {MailIcon} from '../../icons/mail-icon/mail-icon';
import {TelegramIcon} from '../../icons/telegram-icon/telegram-icon';
import {LocationIcon} from '../../icons/location-icon/location-icon';

@Component({
  selector: 'app-contact',
  imports: [
    ArticleTitle,
    PhoneIcon,
    MailIcon,
    TelegramIcon,
    LocationIcon
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

}
