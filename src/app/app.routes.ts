import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { ChildActivationStart, Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { DashboardComponent } from './admin/components/dashboard/dashboard.component'
import { authGuard } from './guard/auth-guard';
import { ManageBusinessComponent } from './admin/components/manage-business/manage-business.component';
import { CategoryComponent } from './admin/components/manage-category/category.component';
import { BusinessComponent } from './components/business/business.component';
import { ReviewComponent } from './components/review/review.component';
import { FavoriteComponent } from './components/favorite/favorite.component';

export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'register', component: RegisterComponent, children: [
          { path: 'login',component: LoginComponent }]
      },
    { path: 'login', component: LoginComponent },
    { path: '', component: HomeComponent },
    { path: 'category', component: CategoryComponent },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'business', component: BusinessComponent },
    { path: 'review', component: ReviewComponent },
    { path: 'favorite', component: FavoriteComponent },

    {
        path: "admin", 
        component: AdminComponent, 
        data: { breadcrumb: 'Admin' }, 
        children: [
          { path: "", redirectTo: "dashboard", pathMatch: "full" },
          { 
            path: "dashboard", 
            component: DashboardComponent, 
            canActivate: [authGuard], 
            data: { breadcrumb: 'Dashboard' } 
          },
          { 
            path: "manage-business", 
            component: ManageBusinessComponent, 
            data: { breadcrumb: 'Manage-business' } 
          },
          { 
            path: "manage-category", 
            component: CategoryComponent, 
            data: { breadcrumb: 'Manage-Category' } 
          }
        ]
      }
];
