import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-filterssorting',
  templateUrl: './filterssorting.component.html',
  styleUrls: ['./filterssorting.component.css']
})
export class FilterssortingComponent extends BaseCtl{

   constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
      super(locator.endpoints.FILTERSSORTING, locator, route);
    }

}
