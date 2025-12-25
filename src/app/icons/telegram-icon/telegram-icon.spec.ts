import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelegramIcon } from './telegram-icon';

describe('TelegramIcon', () => {
  let component: TelegramIcon;
  let fixture: ComponentFixture<TelegramIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelegramIcon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelegramIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
