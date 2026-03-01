import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AppComponent } from './app/app'; // Ensure this matches the class name in app.ts

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimationsAsync()
  ]
}).catch(err => console.error(err));