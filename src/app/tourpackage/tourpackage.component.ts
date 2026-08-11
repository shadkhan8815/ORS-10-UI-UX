import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tourpackage',
  templateUrl: './tourpackage.component.html',
  styleUrls: ['./tourpackage.component.css']
})
export class TourpackageComponent extends BaseCtl {

  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
        super(locator.endpoints.TOUR, locator, route);
      }

}
