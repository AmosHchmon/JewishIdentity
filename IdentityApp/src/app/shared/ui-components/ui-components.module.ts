import {
  NgModule
} from '@angular/core';
import {
  CommonModule
} from '@angular/common';

import {
  MatIconModule
} from '@angular/material/icon';
import {MatMenuModule} from '@angular/material/menu';
import {MatBadgeModule} from '@angular/material/badge';
import {MatSelectModule} from '@angular/material/select';
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MAT_DATE_LOCALE, MatNativeDateModule } from '@angular/material/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {NgxMatTimepickerModule} from 'ngx-mat-timepicker';
import { MatButtonModule } from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatListModule} from '@angular/material/list';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import { MatButtonToggleModule } from "@angular/material/button-toggle";
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatIconModule,
    MatBadgeModule,
    MatSelectModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    NgxMatTimepickerModule.setLocale('he-IL'),
    MatButtonModule,
    MatCheckboxModule,
    MatMenuModule,
    MatListModule,
    MatButtonToggleModule,
    MatAutocompleteModule,
 MatTableModule,
    MatSortModule,
    MatPaginatorModule,
  ],
  exports: [
    MatIconModule,
    MatBadgeModule,
    MatSelectModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
    NgxMatTimepickerModule,
    MatButtonModule,
    MatCheckboxModule,
    MatMenuModule,
    MatListModule,
    MatButtonToggleModule,
    MatAutocompleteModule,
     MatTableModule,
    MatSortModule,
    MatPaginatorModule,
  ],
  providers:[
    { provide: MAT_DATE_LOCALE, useValue: 'he-IL' },
    MatDatepickerModule,
    MatNativeDateModule
  ]
})
export class UiComponentsModule {}
