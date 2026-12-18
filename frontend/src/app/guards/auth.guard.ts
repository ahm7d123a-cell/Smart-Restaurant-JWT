import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    if (!this.authService.isLoggedIn()) {
      return this.router.createUrlTree(['/login']);
    }

    const path = route.routeConfig && route.routeConfig.path;
    const adminPage = path === 'customers' || path === 'tables';

    if (adminPage && !this.authService.hasAdminAccess()) {
      return this.router.createUrlTree(['/orders']);
    }

    if (path === 'menu' && !this.authService.canViewMenuItems()) {
      return this.router.createUrlTree(['/orders']);
    }

    return true;
  }
}
