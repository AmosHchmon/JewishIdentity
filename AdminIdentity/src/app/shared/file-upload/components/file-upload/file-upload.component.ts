import { Component, OnInit, Input, ViewChild, ElementRef, Renderer2, Output, EventEmitter, AfterViewInit, OnChanges, SimpleChanges, forwardRef } from '@angular/core';
import { IFileResult } from '../../model/file-result.model';
import { FileService } from '../../services/file.service';
import { AlertService } from '../../../../core/services/alert.service';
import * as _ from 'lodash';
import { NG_VALUE_ACCESSOR, NG_VALIDATORS, ControlValueAccessor, Validator, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FileUploadComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => FileUploadComponent),
      multi: true
    }
  ]
})
export class FileUploadComponent implements OnInit,OnChanges,AfterViewInit,ControlValueAccessor, Validator {

  @Input('multiple') Multiple: boolean;
  @Input('readonly') ReadOnly: boolean;
  @Input('layout') Layout: string;
  @Input('mimeType') MimeType: string = "application/pdf";
  @Input('name') Name: string = "files";
  @Input('title') Title: string;
  @Input('type') Type: any;
  @Input() Required: boolean = true;
  @Input() FileArray?: Array<IFileResult> | null = [];
  @Output() FileArrayChange?: EventEmitter<Array<IFileResult> | null> = new EventEmitter<Array<IFileResult> | null>();
  @ViewChild('fileInput') fileInput: ElementRef;

  public get IsExistFile(): boolean {
    if(this.FileArray) {
      return this.FileArray.length > 0;
    }
    return false;
  }

  onChange = (value: any) => {};
  onTouched = () => {};

  constructor(private fileUploadService: FileService,
    private alertService: AlertService,
    private renderer: Renderer2) {
  }

  // Implementing ControlValueAccessor
  writeValue(value: any): void {
    this.FileArray = value || [];
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.ReadOnly = isDisabled;
  }

  // Implementing Validator
  validate(control: AbstractControl): ValidationErrors | null {
    if (this.Required && !this.IsExistFile) {
      return { requiredFile: true };
    }
    return null;
  }
  
  ngOnChanges(changes: SimpleChanges): void {
    if (changes["FileArray"] !== undefined && !changes["FileArray"].firstChange) {

      this.InitModel();

    }
  }

  ngOnInit(): void {

    this.InitModel();

  }

  public get IsValid(): boolean {
    return this.Required && this.IsExistFile;
  }

  ngAfterViewInit(): void {
    
     if (this.Multiple) {
      this.renderer.setAttribute(this.fileInput.nativeElement, 'multiple', '');
    }else{
      this.renderer.removeAttribute(this.fileInput.nativeElement, 'multiple');

    }
  }

  onAdd() {

    this.fileInput.nativeElement.click();

  }

  onDelete(fileId?: string) {

    if (fileId === undefined) {
      this.FileArray = [];
    } else {
      _.remove(this.FileArray, (x: IFileResult) => x.FileId === fileId);
    }

    this.FileArrayChange.emit(this.FileArray);
    this.onChange(this.FileArray);
  }

  async onUploadFile(files: File[]) {

    try {

      const result = await this.fileUploadService.upload(files)

      // tslint:disable-next-line:prefer-const
      for (let item of result) {
        const file: IFileResult = Object.assign({}, item, { FileType: this.Type });

        this.FileArray.push(file);

        this.FileArrayChange.emit(this.FileArray);

        this.onChange(this.FileArray);
      }

    } catch (e) {

      this.alertService.error(e);

    }

  }

  onDownload(file: IFileResult) {

    this.fileUploadService.download(file.FileId)
      .then(response => response.blob())
      .then(blob => {
          var objectUrl = URL.createObjectURL(blob);
          window.open(objectUrl, '_blank')
      })
      .catch((e) => {
        this.alertService.error(e);
      });

  }

  private InitModel() {

    let firstFile = _.first(this?.FileArray);

    if (this.FileArray === undefined || firstFile == undefined || firstFile.FileId == null) {
      this.FileArray = [];
    }

    if (firstFile !== undefined) {

      this.Type = firstFile.FileType

    }



  }

}
