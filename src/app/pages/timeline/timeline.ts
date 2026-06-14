import { ChangeDetectionStrategy, Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-timeline',
  imports: [CommonModule, MatIconModule],
  templateUrl: './timeline.html'
})
export class Timeline {
  experienceTimeline = PORTFOLIO_DATA.experience;
  ui = PORTFOLIO_DATA.ui.timeline;

  // Modern active filter state using Angular signals
  activeFilter = signal<string>('all');

  // Dynamic configuration to avoid hardcoded UI strings in HTML template
  headers = {
    title: this.ui.title,
    subtitleAccent: this.ui.accent,
    description: this.ui.description
  };

  timelineFilters = this.ui.filters;

  emptyState = {
    title: this.ui.emptyTitle,
    description: this.ui.emptyDescription
  };

  // Computed state to dynamically derive list from signals
  filteredTimeline = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.experienceTimeline;
    }
    return this.experienceTimeline.filter(item => item.type === filter);
  });

  // Action method
  setFilter(filter: string) {
    this.activeFilter.set(filter);
  }
}
