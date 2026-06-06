import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatIconModule,
    NgIf
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  isCollapsed = false;
  isMobileOpen = false;

  @HostListener('window:resize', [])
  onResize() {
    if (window.innerWidth > 1024) {
      this.isMobileOpen = false;
    }
  }

  toggleSidebar() {
    if (window.innerWidth <= 768) {
      this.isMobileOpen = !this.isMobileOpen;
    } else {
      this.isCollapsed = !this.isCollapsed;
    }
  }

  closeMobileMenu() {
    this.isMobileOpen = false;
  }

  get isTablet(): boolean {
    return window.innerWidth <= 1024 && window.innerWidth > 768;
  }
}