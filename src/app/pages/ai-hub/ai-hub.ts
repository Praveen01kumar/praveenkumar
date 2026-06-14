import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-ai-hub',
  imports: [CommonModule, MatIconModule],
  templateUrl: './ai-hub.html'
})
export class AiHub {
  aiShowcase = PORTFOLIO_DATA.aiShowcase;
  ui = PORTFOLIO_DATA.ui.aiHub;
}
