import { ICity } from './../model/city';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'src/app/core/abstract/base-service';
import { ConfigurationService } from 'src/app/core/services/configuration.service';
import { enmListType } from '../enums/list-type.enum';
import { ddlListItem } from '../model/drop-down-item';
import { IListItem } from '../model/list-item';
import { IListType } from '../model/list-type';

@Injectable({
  providedIn: 'root'
})
export class ListService extends BaseService {

  private ListItems: Array<IListItem>;
  private Activities: Array<any>;
  private Cities: Array<any>;





  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("ListService");
  }

    getItemList(): Promise<Array<IListItem>> {

        return this.http.get(this.configService.getApiUrl.call(this) + '/listitem').toPromise<any>()
            .then((res) => {

                this.ListItems = res;

                return res;

            });
    }

    //#region [other list]
  private getActivities(): Promise<Array<any>> {

      return this.http.get(this.configService.getApiUrl.call(this) + '/activities').toPromise<any>()
        .then((res) => {

          this.Activities = res;

          return res;

        });

  }

  public getCities(): Promise<Array<ICity>> | Array<ICity> {

    if (this.Cities)
      return this.Cities;

      return this.http.get(this.configService.getApiUrl.call(this) + '/cities').toPromise<any>()
        .then((res) => {

          this.Cities = res;

          return res;

        });

  }


  public async getActivitiesList() {

    let list = Array<any>();

    if (!this.Activities) {

      list = await this.getActivities();

    } else {

      list = this.Activities;

    }

    let resultList = list.map(x => new ddlListItem(`${x.Name}`, x.Id));

    return resultList;

  }

    //#endregion

    //#region [helper methods]

  public async GetListByType(listType: enmListType) {

    let list = Array<IListItem>();

    if (!this.ListItems) {

      list = await this.getItemList();

    } else {

      list = this.ListItems;

    }

    return list.filter(x => x.ListTypeId == listType);

  }

  public resetList(){
   // this.ListItems = this.Projects = this.Managers = this.Suplliers = null;
  }

  //#endregion
}
