import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';
import { BaseListCtl } from '../base-list.component';

@Component({
  selector: 'app-tourpackage-list',
  templateUrl: './tourpackage-list.component.html',
  styleUrls: ['./tourpackage-list.component.css']
})
export class TourpackageListComponent extends BaseListCtl{

   constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
          super(locator.endpoints.TOUR, locator, route);
        }

}
