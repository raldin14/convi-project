import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { SigninService } from './auth/signin-service.service';
import { Initial_State } from './types';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    @if(userService.isLoggedIn()){
      <!--button (click)="logout()">Logout</button-->
    }
    
    <router-outlet />
  `,
  styles: [],
})
export class AppComponent {
  userService = inject(SigninService);
  #router = inject(Router);

  logout() {
    this.userService.accessToken.set('');
    this.userService.refreshToken.set('');
    this.userService.user.set(Initial_State);
    this.#router.navigate(['', 'signin']);
  }
}
