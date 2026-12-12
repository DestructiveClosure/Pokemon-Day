import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { POKEMON_CONFIG } from './Config/pokemon-config';
import { PokemonService } from './Services/pokemon-service';
import {MockPokemonService} from "./Services/mock-pokemon-service"
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { loggingInterceptor } from '../app/Interceptors/logging-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    /* Registering the Router */
    provideRouter(routes, withComponentInputBinding()),
    /* Using the InjectionToken */
    {
      provide: POKEMON_CONFIG,
      useValue: {
        apiBaseUrl: 'https://pokeapi.co/api/v2',
        defaultCity: 'Windsor'
      }
    },
    /* Using a MockService */
    {
      provide: PokemonService,
      useClass: MockPokemonService
    },
    // HttpClient is already provided by default. This call is only here to add the interceptor.
    provideHttpClient(withInterceptors([loggingInterceptor]))

  ]
};
