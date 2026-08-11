import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterssortingComponent } from './filterssorting.component';

describe('FilterssortingComponent', () => {
  let component: FilterssortingComponent;
  let fixture: ComponentFixture<FilterssortingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FilterssortingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterssortingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
