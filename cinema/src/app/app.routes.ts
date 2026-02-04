import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Movie } from './pages/movie/movie';
import { Session } from './pages/session/session';
import { Contact } from './pages/contact/contact';
export const routes: Routes = [{
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
},{
    path: "accueil",
    component: Home
},{
    path: "films",
    component: Movie
},{
    path: "séances",
    component: Session
},{
    path: "contact",
    component: Contact
},


];
