import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-case-studies',
  imports: [CommonModule, MatIconModule],
  templateUrl: './case-studies.html'
})
export class CaseStudies {
  allCaseStudies = PORTFOLIO_DATA.caseStudies;
  ui = PORTFOLIO_DATA.ui.caseStudies;
  expandedCaseStudy = signal<string | null>(null);

  toggleCaseStudy(id: string) {
    this.expandedCaseStudy.update(current => current === id ? null : id);
  }
}
