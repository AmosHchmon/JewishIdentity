import { IFileResult } from "app/shared/file-upload/model/file-result.model";

export interface IProject {
    Id: number;
    TenderId: number;
    Name: string;
    Description: string;
    Date: Date;
    Files?: Array<IFileResult>;
}

