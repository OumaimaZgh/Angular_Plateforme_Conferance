import { Routes } from '@angular/router';
import { ConferenceList } from './Component/conference-list/conference-list';
import { Notifications } from './Component/notifications/notifications';
import { UserProfile } from './Component/user-profile/user-profile';
import { FriendsList } from './Component/friends-list/friends-list';
import { Errorpage } from './Component/errorpage/errorpage';

export const routes: Routes = [
  { path: '', redirectTo: 'conflist', pathMatch: 'full' },     // page d'ouverture
  { path: 'home', redirectTo: 'conflist', pathMatch: 'full' }, // lien « Accueil »
  { path: 'conflist', component: ConferenceList },
  { path: 'notif', component: Notifications },
  
  { path: 'profile', component: UserProfile },
  { path: 'friends', component: FriendsList },
  { path: '**', component: Errorpage },                    // URL inconnue
];