import { IPeakEvent } from './../../../views/admin/model/peak-event';
import { IActivity } from './../../../views/admin/model/activity';
import { ISupplier } from 'app/views/admin/model/supplier';
import { IMember } from './../../../views/admin/model/member';
import { IProject } from 'app/views/admin/model/project';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from 'app/core/abstract/base-service';
import { enmListType } from 'app/core/enums/list-type.enum';
import { ConfigurationService } from 'app/core/services/configuration.service';
import { ddlListItem } from 'app/shared/models/drop-down-item';
import { IListItem } from '../../models/list-item';
import { IListType } from '../../models/list-type';

@Injectable({
  providedIn: 'root'
})
export class ListService extends BaseService {

    private ListItems: Array<IListItem>;
    private Projects: Array<IProject>;
    private Managers: Array<IMember>;
    private Suplliers: Array<ISupplier>;
    private Activities: Array<IActivity>;
    private Events: Array<IPeakEvent>;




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

    updateItem(obj: IListItem): Promise<IListItem> {

        return this.http.put(this.configService.getApiUrl.call(this) + '/listitem', obj).toPromise<any>();

    }

    createItem(obj: IListItem): Promise<IListItem> {

        return this.http.post(this.configService.getApiUrl.call(this) + '/listitem', obj).toPromise<any>();

    }

    deleteItem(id: number): Promise<any> {

        return this.http.delete(this.configService.getApiUrl.call(this) + '/listitem/' + id).toPromise();

    }

    getTypeList(): Promise<Array<IListType>> {

        return this.http.get(this.configService.getApiUrl.call(this) + '/listType').toPromise<any>();

    }

    updateType(obj: IListType): Promise<IListType> {

        return this.http.put(this.configService.getApiUrl.call(this) + '/listType', obj).toPromise<any>();

    }

    createType(obj: IListType): Promise<IListType> {

        return this.http.post(this.configService.getApiUrl.call(this) + '/listType', obj).toPromise<any>();

    }

    deleteType(id: number): Promise<any> {

        return this.http.delete(this.configService.getApiUrl.call(this) + '/listType/' + id).toPromise();

    }

    //#region [other list]
    private getProjects(): Promise<Array<IProject>> {

      return this.http.get(this.configService.getApiUrl.call(this) + '/projects').toPromise<any>()
        .then((res) => {

          this.Projects = res;

          return res;

        });

  }

  public async getProjectsList() {

    let list = Array<IProject>();

    if (!this.Projects) {

      list = await this.getProjects();

    } else {

      list = this.Projects;

    }

    let resultList = list.map(x => new ddlListItem(`${x.Name} ${x.Description == null ? '' : ' - ' + x.Description}`, x.Id));
    
    return resultList;

  }

   private getSuppliers(): Promise<Array<ISupplier>> {

      return this.http.get(this.configService.getApiUrl.call(this) + '/suppliers').toPromise<any>()
        .then((res) => {

          this.Suplliers = res;

          return res;

        });

  }

  public async getSuppliersList() {

    let list = Array<ISupplier>();

    if (!this.Suplliers) {

      list = await this.getSuppliers();

    } else {

      list = this.Suplliers;

    }

    let resultList = list.map(x => new ddlListItem(`${x.Name} ${x.SupplierGovId == null ? '' : ' - ' + x.SupplierGovId}`, x.Id));
    
    return resultList;

  }

   private getManagers(): Promise<Array<IMember>> {

      return this.http.get(this.configService.getApiUrl.call(this) + '/managers').toPromise<any>()
        .then((res) => {

          this.Managers = res;

          return res;

        });

  }

  public async getManagersList() {

    let list = Array<IMember>();

    if (!this.Managers) {

      list = await this.getManagers();

    } else {

      list = this.Managers;

    }

    let resultList = list.map(x => new ddlListItem(`${x.FullName} - ${x.Mail}`, x.Id));
    
    return resultList;

  }

  private getActivities(): Promise<Array<IActivity>> {

      return this.http.get(this.configService.getApiUrl.call(this) + '/activities').toPromise<any>()
        .then((res) => {

          this.Activities = res;

          return res;

        });

  }

  public async getActivitiesList() {

    let list = Array<IActivity>();

    if (!this.Activities) {

      list = await this.getActivities();

    } else {

      list = this.Activities;

    }

    let resultList = list.map(x => new ddlListItem(`${x.Name}`, x.Id));
    
    return resultList;

  }

  private getEvents(): Promise<Array<IPeakEvent>> {

      return this.http.get(this.configService.getApiUrl.call(this) + '/events').toPromise<any>()
        .then((res) => {

          this.Events = res;

          return res;

        });

  }

  public async getEventList() {

    let list = Array<IPeakEvent>();

    if (!this.Events) {

      list = await this.getEvents();

    } else {

      list = this.Events;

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

  public async GetListItemByType(listType: enmListType) {

    let list = Array<IListItem>();

    if (!this.ListItems) {

      list = await this.getItemList();

    } else {

      list = this.ListItems;

    }

    let resultList = list.filter(x => x.ListTypeId == listType).map(x => new ddlListItem(x.Text, x.Key));

    return resultList;

  }

  public resetList(){
    this.ListItems = this.Projects = this.Managers = this.Suplliers = this.Activities = this.Events = null;
  }


  //#endregion
}
