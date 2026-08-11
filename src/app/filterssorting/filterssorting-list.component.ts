import { Component } from '@angular/core';
import { BaseListCtl } from '../base-list.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-filterssorting-list',
  templateUrl: './filterssorting-list.component.html',
  styleUrls: ['./filterssorting-list.component.css']
})
export class FilterssortingListComponent extends BaseListCtl{

  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
        super(locator.endpoints.FILTERSSORTING, locator, route);
      }

}
