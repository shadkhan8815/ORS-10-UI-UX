import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventregistrationListComponent } from './eventregistration-list.component';

describe('EventregistrationListComponent', () => {
  let component: EventregistrationListComponent;
  let fixture: ComponentFixture<EventregistrationListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EventregistrationListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventregistrationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
