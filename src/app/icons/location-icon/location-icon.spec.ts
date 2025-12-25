import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocationIcon } from './location-icon';

describe('LacationIcon', () => {
  let component: LocationIcon;
  let fixture: ComponentFixture<LocationIcon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocationIcon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocationIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
