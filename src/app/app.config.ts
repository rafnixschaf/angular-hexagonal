import {ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection} from '@angular/core';
import {provideRouter} from '@angular/router';

import {routes} from './app.routes';
import TodosDisplayer from './domain/todos-displayer';
import {TodoAdapterService} from './adapters/todo-adapter-service';
import {HttpClient} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
   
    provideRouter(routes),
    // domain classes

  ]
};
