import { Routes } from '@angular/router';
import { provideRouter} from '@angular/router';
import { InicioPage } from './pages/inicio/inicio.page';
import { AboutPage } from './pages/about/about.page';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    component: InicioPage
  },
  {
    path: 'about',
    component: AboutPage
  },
  {
    path: 'content',
    loadComponent: () => import('./pages/content/content.page').then( m => m.ContentPage)
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil.page').then( m => m.PerfilPage)
  },
];

export const appRouter = provideRouter(routes);
 