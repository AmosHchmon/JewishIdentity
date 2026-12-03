import { ISupplierConnection } from './../../model/supplier-conection';
import { Component, Input, OnInit } from '@angular/core';
import { SupplierConnectionService } from '../../services/supplier-connection.service';
import { AlertService } from 'app/core/services/alert.service';

@Component({
  selector: 'app-connection-details-panel',
  templateUrl: './connection-details-panel.component.html',
  styleUrls: ['./connection-details-panel.component.scss']
})
export class ConnectionDetailsPanelComponent implements OnInit {

  public connectionDetails:ISupplierConnection = {};
  @Input() supplierConnectionId:string;

  constructor(private supplierConnectionService: SupplierConnectionService,
    private alertService: AlertService,
    ) { }

  async ngOnInit() {

    try {
      this.connectionDetails = await this.supplierConnectionService.getSupplierConnection(this.supplierConnectionId);
    } catch (error) {
      this.alertService.error(error);
    }

  }

}
