import { ChangeDetectionStrategy, Component, signal, computed, effect, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { PORTFOLIO_DATA } from '../../data/data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-blog-detail',
  imports: [CommonModule, RouterModule, MatIconModule],
  templateUrl: './blog-detail.html'
})
export class BlogDetail {
  private route = inject(ActivatedRoute);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  // Dynamic content configuration to avoid static string hardcoding in templates
  uiStrings = {
    backToList: 'Back to Articles',
    shareText: 'Share Article',
    relatedHeading: 'Related',
    relatedAccent: 'Insights',
    relatedDescription: 'Read other architectural and database engineering notes written by Praveen.',
    readMoreBtn: 'Read Full Post',
    notFoundHeading: 'Article Not Found',
    notFoundDescription: 'The requested technical insight could not be retrieved from the server database.',
    notFoundAction: 'Explore Portfolio Articles'
  };

  // Modern state tracking with Angular signals
  articleId = signal<string | null>(null);

  constructor() {
    // Intercept active route parameter IDs
    this.route.paramMap.subscribe(params => {
      this.articleId.set(params.get('id'));
      // Scroll to top upon navigating to a new post
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // Run dynamic effect to inject SEO Meta headers and Title
    effect(() => {
      const art = this.article();
      if (art) {
        const seoTitleText = art.seoTitle || `${art.title} | Praveen BGP`;
        this.titleService.setTitle(seoTitleText);

        const seoDescText = art.seoDescription || art.excerpt;
        this.metaService.updateTag({ name: 'description', content: seoDescText });

        const seoKeywordsText = art.seoKeywords?.join(', ') || art.tags.join(', ');
        this.metaService.updateTag({ name: 'keywords', content: seoKeywordsText });

        // Open Graph Meta tags
        this.metaService.updateTag({ property: 'og:title', content: seoTitleText });
        this.metaService.updateTag({ property: 'og:description', content: seoDescText });
        this.metaService.updateTag({ property: 'og:image', content: art.coverImage });
        this.metaService.updateTag({ property: 'og:type', content: 'article' });
        this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
      } else {
        this.titleService.setTitle('Technical Insight Not Found | Praveen BGP');
      }
    });
  }

  // Derive target article through computed selectors
  article = computed(() => {
    const activeId = this.articleId();
    if (!activeId) return null;
    return PORTFOLIO_DATA.blog.find(post => post.id === activeId) || null;
  });

  // Compute neighboring posts for section suggestions
  relatedArticles = computed(() => {
    const activePost = this.article();
    if (!activePost) return [];
    return PORTFOLIO_DATA.blog
      .filter(post => post.id !== activePost.id)
      .slice(0, 2);
  });
}
