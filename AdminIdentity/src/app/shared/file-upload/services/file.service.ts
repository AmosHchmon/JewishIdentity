import { Injectable } from '@angular/core';
import { ConfigurationService } from '../../../core/services/configuration.service';
import { IFileResult } from '../model/file-result.model';
import { HttpClient } from '@angular/common/http';
import { BaseService } from 'app/core/abstract/base-service';


@Injectable()
export class FileService extends BaseService {

  constructor(private http: HttpClient, private configService: ConfigurationService) {
    super("FileService");
  }

  upload(files: File[]): Promise<Array<IFileResult>> {

    var formData = new FormData();

    Array.from(files).forEach(f => formData.append('files', f))

    return this.http.post(this.configService.getApiUrl.call(this) + '/upload', formData).toPromise<any>();

  }

  download(fileId: string): Promise<any> {

    return fetch(this.configService.getApiUrl.call(this) + `/download/${fileId}`, {
      method: 'GET',
      credentials: 'include'
    });

  }

}
