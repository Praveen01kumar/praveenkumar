import { 
  ChangeDetectionStrategy, 
  Component, 
  OnInit, 
  signal,
  effect
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home',
  imports: [CommonModule, RouterLink, MatIconModule],
  templateUrl: './home.html'
})
export class Home implements OnInit {
  portfolioData = PORTFOLIO_DATA;
  dev = PORTFOLIO_DATA.developer;
  socials = PORTFOLIO_DATA.socials;
  services = [
  {
    id: 1,
    icon: 'web',
    title: 'Angular Development',
    description:
      'Crafting dynamic, scalable and responsive Angular applications with clean architecture and exceptional user experience.'
  },
  {
    id: 2,
    icon: 'brush',
    title: 'UI/UX Designing',
    description:
      'Designing modern and intuitive interfaces using Angular Material, PrimeNG, Bootstrap and Tailwind CSS.'
  },
  {
    id: 3,
    icon: 'palette',
    title: 'Custom Styling',
    description:
      'Building unique visual identities through advanced CSS, SCSS, animations and custom design systems.'
  },
  {
    id: 4,
    icon: 'bar_chart',
    title: 'Data Visualization',
    description:
      'Creating insightful dashboards using Chart.js, Highcharts and other visualization libraries.'
  },
  {
    id: 5,
    icon: 'dns',
    title: 'Node.js & Express',
    description:
      'Developing secure and high-performance backend services with Node.js and Express.js.'
  },
  {
    id: 6,
    icon: 'storage',
    title: 'Database Management',
    description:
      'Designing and managing MySQL, MongoDB, Sequelize and TypeORM based data solutions.'
  },
  {
    id: 7,
    icon: 'api',
    title: 'API Development',
    description:
      'Building scalable REST APIs and backend integrations for seamless communication between systems.'
  },
  {
    id: 8,
    icon: 'devices',
    title: 'Web Applications',
    description:
      'Developing tailor-made business applications with Angular, Node.js and cloud-ready architecture.'
  },
  {
    id: 9,
    icon: 'person',
    title: 'Portfolio Websites',
    description:
      'Creating modern portfolio websites that highlight personal brands, projects and achievements.'
  },
  {
    id: 10,
    icon: 'shopping_cart',
    title: 'E-Commerce Solutions',
    description:
      'Building scalable online stores with secure payments, product management and optimized performance.'
  },
  {
    id: 11,
    icon: 'school',
    title: 'E-Learning Solutions',
    description:
      'Developing interactive learning platforms with course management and student engagement features.'
  },
  {
    id: 12,
    icon: 'hub',
    title: 'Real-Time Applications',
    description:
      'Implementing WebSockets and Socket.IO powered systems for live updates and collaboration.'
  }
];

  typingTitle = signal<string>('Angular Developer');
  
  // Animated numbers signals
  yearsExpCount = signal<number>(0);
  projectsCompletedCount = signal<number>(0);
  techsUsedCount = signal<number>(0);
  aiIntegrationsCount = signal<number>(0);

  private typingTitles = ['Angular Developer', 'Node.js Engineer', 'AI App Builder', 'Full Stack Engineer'];
  private typingIndex = 0;

  constructor() {
    // Run counting animation inside browser environment
    effect(() => {
      if (typeof window !== 'undefined') {
        this.startCounters();
      }
    });
  }

  ngOnInit() {
    this.startTypingAnimation();
  }

  // Typing simulator
  private startTypingAnimation() {
    if (typeof window === 'undefined') return;

    let charIdx = 0;
    let isDeleting = false;
    let activeString = this.typingTitles[this.typingIndex];

    const run = () => {
      const currentText = isDeleting 
        ? activeString.slice(0, charIdx--) 
        : activeString.slice(0, charIdx++);

      this.typingTitle.set(currentText || '\u00A0');

      let delay = isDeleting ? 40 : 80;

      if (!isDeleting && charIdx > activeString.length) {
        isDeleting = true;
        delay = 1800; // Hold full text
      } else if (isDeleting && charIdx < 0) {
        isDeleting = false;
        charIdx = 0;
        this.typingIndex = (this.typingIndex + 1) % this.typingTitles.length;
        activeString = this.typingTitles[this.typingIndex];
        delay = 400; // Pause before typing next word
      }

      setTimeout(run, delay);
    };

    setTimeout(run, 1000);
  }

  // Stats counting effects
  private startCounters() {
    const limits = { exp: 4, projects: 15, tech: 32, ai: 3 };
    
    // Animate exp
    let curExp = 0;
    const intervalExp = setInterval(() => {
      if (curExp < limits.exp) {
        curExp++;
        this.yearsExpCount.set(curExp);
      } else {
        clearInterval(intervalExp);
      }
    }, 150);

    // Animate projects
    let curProj = 0;
    const intervalProj = setInterval(() => {
      if (curProj < limits.projects) {
        curProj += 1;
        this.projectsCompletedCount.set(curProj);
      } else {
        clearInterval(intervalProj);
      }
    }, 25);

    // Animate tech
    let curTech = 0;
    const intervalTech = setInterval(() => {
      if (curTech < limits.tech) {
        curTech += 1;
        this.techsUsedCount.set(curTech);
      } else {
        clearInterval(intervalTech);
      }
    }, 50);

    // Animate ai
    let curAi = 0;
    const intervalAi = setInterval(() => {
      if (curAi < limits.ai) {
        curAi += 1;
        this.aiIntegrationsCount.set(curAi);
      } else {
        clearInterval(intervalAi);
      }
    }, 60);
  }
}
