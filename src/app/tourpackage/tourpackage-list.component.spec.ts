import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TourpackageListComponent } from './tourpackage-list.component';

describe('TourpackageListComponent', () => {
  let component: TourpackageListComponent;
  let fixture: ComponentFixture<TourpackageListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TourpackageListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TourpackageListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
