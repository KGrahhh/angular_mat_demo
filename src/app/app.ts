import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatAutocompleteModule, MatCheckboxModule, MatDatepickerModule,
    MatFormFieldModule, MatInputModule, MatRadioModule, MatSliderModule,
    MatCardModule, MatExpansionModule, MatButtonModule, MatChipsModule,
    MatBadgeModule, MatNativeDateModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  private fb = inject(FormBuilder);
  countries: string[] = ['United States', 'United Kingdom', 'Canada', 'Philippines'];
  submittedData: any = null;

  userForm = this.fb.group({
    country: [''],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]], // minLength added
    gender: ['male'],
    address: [''],
    birthDate: [null, Validators.required],
    level: [10],
    interest: ['Design'],
    terms: [false, Validators.requiredTrue]
  });

  submit() {
    if (this.userForm.valid) {
      this.submittedData = this.userForm.value;
    }
  }
}