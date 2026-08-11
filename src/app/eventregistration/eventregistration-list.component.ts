import { Component } from '@angular/core';
import { BaseListCtl } from '../base-list.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-eventregistration-list',
  templateUrl: './eventregistration-list.component.html',
  styleUrls: ['./eventregistration-list.component.css']
})
export class EventregistrationListComponent extends BaseListCtl {

   constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
        super(locator.endpoints.EVENTREGISTRATION, locator, route);
      }

}
