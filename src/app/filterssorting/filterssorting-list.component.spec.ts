import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterssortingListComponent } from './filterssorting-list.component';

describe('FilterssortingListComponent', () => {
  let component: FilterssortingListComponent;
  let fixture: ComponentFixture<FilterssortingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FilterssortingListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterssortingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
