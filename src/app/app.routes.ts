import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/layout/layout').then((m) => m.Layout),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then((m) => m.Home)
      },
      {
        path: 'skills',
        loadComponent: () => import('./pages/skills/skills').then((m) => m.Skills)
      },
      {
        path: 'projects',
        loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects)
      },
      {
        path: 'timeline',
        loadComponent: () => import('./pages/timeline/timeline').then((m) => m.Timeline)
      },
      {
        path: 'blog',
        loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog)
      },
      {
        path: 'blog/:id',
        loadComponent: () => import('./pages/blog/blog-detail').then((m) => m.BlogDetail)
      },
      {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact)
      },
      {
        path: 'case-studies',
        loadComponent: () => import('./pages/case-studies/case-studies').then((m) => m.CaseStudies)
      },
    ]
  },
  {
  path: '**',
  redirectTo: ''
}
];
