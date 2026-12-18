import { Component, signal, ViewChild, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AuthService } from '../core/services/auth.service';
import { NotificationService } from '../core/services/notification.service';
import { LoadingService } from '../core/services/loading.service';
import { SearchService } from '../core/services/search.service';
import { UserRole, GlobalSearchResult } from '../core/models';
import { Subject, debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';
import { Router } from '@angular/router';
import { ThemeService } from '../core/services/theme.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
  roles?: UserRole[];
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule, RouterModule, MatSidenavModule, MatToolbarModule,
    MatIconModule, MatButtonModule, MatListModule, MatBadgeModule,
    MatMenuModule, MatDividerModule, MatProgressBarModule
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class LayoutComponent {
  @ViewChild('sidenav') sidenav!: MatSidenav;

  isMobile = signal(false);
  sidenavOpened = signal(true);
  searchResults = signal<GlobalSearchResult[]>([]);
  showSearchResults = signal(false);

  private readonly searchSubject = new Subject<string>();

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Jobs', icon: 'work', route: '/jobs' },
    { label: 'Candidates', icon: 'people', route: '/candidates' },
    { label: 'Resume Upload', icon: 'upload_file', route: '/resumes', roles: [UserRole.Admin, UserRole.Recruiter] },
    { label: 'AI Analysis', icon: 'analytics', route: '/analysis' },
    { label: 'Interviews', icon: 'event', route: '/interviews' },
    { label: 'Workflows', icon: 'account_tree', route: '/workflows', roles: [UserRole.Admin] },
    { label: 'Emails', icon: 'email', route: '/emails', roles: [UserRole.Admin, UserRole.Recruiter] },
    { label: 'Notifications', icon: 'notifications', route: '/notifications' },
    { label: 'Audit Trail', icon: 'history', route: '/audit', roles: [UserRole.Admin] }
  ];

  constructor(
    readonly authService: AuthService,
    readonly notificationService: NotificationService,
    readonly loadingService: LoadingService,
    readonly themeService: ThemeService,
    private readonly searchService: SearchService,
    private readonly breakpointObserver: BreakpointObserver,
    private readonly router: Router
  ) {
    this.breakpointObserver.observe([Breakpoints.Handset]).subscribe(result => {
      this.isMobile.set(result.matches);
      this.sidenavOpened.set(!result.matches);
    });

    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => query.length >= 2 ? this.searchService.search(query) : of([]))
    ).subscribe(results => {
      this.searchResults.set(results);
      this.showSearchResults.set(results.length > 0);
    });
  }

  get visibleNavItems(): NavItem[] {
    return this.navItems.filter(item => {
      if (!item.roles) return true;
      return this.authService.hasRole(...item.roles);
    });
  }

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.searchSubject.next(query);
  }

  navigateToResult(result: GlobalSearchResult): void {
    this.showSearchResults.set(false);
    this.router.navigateByUrl(result.link);
  }

  toggleSidenav(): void {
    this.sidenavOpened.update(v => !v);
  }

  logout(): void {
    this.authService.logout();
  }
}
