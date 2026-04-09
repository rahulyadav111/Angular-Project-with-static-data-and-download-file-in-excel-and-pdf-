import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // import in mandatory for routing to work
import { provideRouter, Route } from '@angular/router';
import { routes } from './app/app.routes';   // import in mandatory for routing to work



bootstrapApplication(App, {
  providers: [provideRouter(routes)] // important: register your routes
});

