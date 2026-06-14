import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-blog',
  imports: [CommonModule, MatIconModule, RouterModule],
  templateUrl: './blog.html'
})
export class Blog {
  portfolioData = PORTFOLIO_DATA;
  ui = PORTFOLIO_DATA.ui.blog;
  blogPosts = PORTFOLIO_DATA.blog;
  githubRepos = PORTFOLIO_DATA.githubStats.repos;
}
