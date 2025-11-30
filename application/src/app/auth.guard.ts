import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Check if user is logged in (stored in localStorage for simplicity)
  const isLoggedIn = localStorage.getItem('isLoggedIn');

  if (isLoggedIn === 'true') {
    return true; // allow access
  } else {
    router.navigate(['/login']); // redirect to login page
    return false;
  }
};
