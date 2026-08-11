import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-bankaccount',
  templateUrl: './bankaccount.component.html',
  styleUrls: ['./bankaccount.component.css']
})
export class BankaccountComponent extends BaseCtl {

constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
      super(locator.endpoints.BANK, locator, route);
    }

}
