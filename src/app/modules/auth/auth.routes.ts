import { Routes } from "@angular/router";

export const AUTH_ROUTES: Routes = [
    {
        path: '',
        children: [
            {
                path: 'login',
                loadComponent: () => import('./presentation/pages').then(m => m.LoginPage)
            }
        ]
    }
]