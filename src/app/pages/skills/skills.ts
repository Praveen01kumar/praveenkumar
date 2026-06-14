import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-skills',
  imports: [CommonModule, MatIconModule],
  templateUrl: './skills.html'
})
export class Skills {
  skillsCategories = PORTFOLIO_DATA.skills;
  ui = PORTFOLIO_DATA.ui.skills;
}
