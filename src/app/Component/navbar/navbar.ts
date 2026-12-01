import { Component, inject, signal } from '@angular/core';
import { Confservices } from '../../Services/confservices';
import { RouterLink, RouterLinkActive } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  service = inject(Confservices);
  length = this.service.size;

  links = signal([
    { name: 'Home', path: '/home' },
    { name: 'Profil', path: '/Profile' },
    { name: 'Conference', path: '/Confs' },
    { name: 'Friends', path: '/friends' },
    { name: 'Notifications', path: '/Notif' },
  ]);
}