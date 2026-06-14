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

  // Modern active filter state using Angular signals
  activeFilter = signal<string>('all');

  // Dynamic configuration to avoid hardcoded UI strings in HTML template
  headers = {
    title: 'Professional',
    subtitleAccent: 'Timeline',
    description: "Praveen's commercial accomplishments optimizing workflows and spearheading full stack modules across rapid milestones."
  };

  timelineFilters = [
    { id: 'all', label: 'All Milestones', icon: 'all_inclusive' },
    { id: 'work', label: 'Work Experience', icon: 'business_center' },
    // { id: 'milestone', label: 'Milestones & Labs', icon: 'star' },
    { id: 'education', label: 'Education & Honors', icon: 'school' }
  ];

  emptyState = {
    title: 'No milestone records match this filter parameter.',
    description: "Try choosing another filter category tab to view other tracks of Praveen's curriculum."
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
