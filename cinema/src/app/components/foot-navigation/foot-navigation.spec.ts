import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FootNavigation } from './foot-navigation';

describe('FootNavigation', () => {
  let component: FootNavigation;
  let fixture: ComponentFixture<FootNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FootNavigation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FootNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
