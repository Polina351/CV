import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NameHeader } from './name-header';

describe('NameHeader', () => {
  let component: NameHeader;
  let fixture: ComponentFixture<NameHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NameHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NameHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
