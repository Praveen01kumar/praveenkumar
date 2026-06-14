import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA, ProjectItem } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-projects',
  imports: [CommonModule, MatIconModule],
  templateUrl: './projects.html'
})
export class Projects {
  allProjects = PORTFOLIO_DATA.projects;
  ui = PORTFOLIO_DATA.ui.projects;
  
  // Signals for state management
  projectFilter = signal<string>(this.ui.allFilter);
  selectedProject = signal<ProjectItem | null>(null);

  // Computed signal for filtered projects
  filteredProjects = computed(() => {
    const filter = this.projectFilter();
    if (filter === this.ui.allFilter) {
      return this.allProjects;
    }
    return this.allProjects.filter(p => p.category === filter);
  });

  // Unique project categories (for template tag lists)
  projectCategories = computed(() => {
    const cats = new Set<string>();
    cats.add(this.ui.allFilter);
    this.allProjects.forEach(p => cats.add(p.category));
    return Array.from(cats);
  });

  setFilter(tag: string) {
    this.projectFilter.set(tag);
  }

  openProjectModal(proj: ProjectItem) {
    this.selectedProject.set(proj);
  }

  closeProjectModal() {
    this.selectedProject.set(null);
  }
}
