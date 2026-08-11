import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-eventregistration',
  templateUrl: './eventregistration.component.html',
  styleUrls: ['./eventregistration.component.css']
})
export class EventregistrationComponent extends BaseCtl {

   constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
      super(locator.endpoints.EVENTREGISTRATION, locator, route);
    }

}
