import { 
  ChangeDetectionStrategy, 
  Component, 
  ElementRef, 
  OnInit, 
  ViewChild, 
  effect, 
  inject, 
  signal 
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { PORTFOLIO_DATA } from '../../data/data';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  time: string;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-layout',
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    MatIconModule, 
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive
  ],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class Layout implements OnInit {
  private fb = inject(FormBuilder);

  portfolioData = PORTFOLIO_DATA;
  dev = PORTFOLIO_DATA.developer;
  navigation = PORTFOLIO_DATA.navigation;

  // Global visual theme control state
  darkMode = signal<boolean>(true);

  // Mobile navigation/actions drawer open state
  mobileMenuOpen = signal<boolean>(false);

  // Chatbot signals
  chatOpen = signal<boolean>(false);
  chatMessages = signal<ChatMessage[]>([
    {
      role: 'assistant',
      text: "Hello! I am Praveen's AI Assistant. Ask me anything about his technical stack, key projects, cloud experience, or availability!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  chatLoading = signal<boolean>(false);

  // Forms
  chatForm!: FormGroup;

  @ViewChild('chatScrollContainer') private chatScrollContainer!: ElementRef;

  constructor() {
    // Reactive updates to body theme tag
    effect(() => {
      const isDark = this.darkMode();
      if (typeof window !== 'undefined') {
        const body = document.body;
        if (isDark) {
          body.classList.remove('light-mode');
        } else {
          body.classList.add('light-mode');
        }
      }
    });
  }

  ngOnInit() {
    this.chatForm = this.fb.group({
      message: ['', [Validators.required]]
    });
  }

  toggleTheme() {
    this.darkMode.update(v => !v);
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu() {
    this.mobileMenuOpen.set(false);
  }

  scrollToTop() {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Chat Actions
  toggleChat() {
    this.chatOpen.update(v => !v);
    if (this.chatOpen()) {
      this.scrollChatToBottom();
    }
  }

  askPresetQuestion(qText: string) {
    this.sendChatMessage(qText);
  }

  onSubmitChat() {
    if (this.chatForm.invalid) return;
    const text = this.chatForm.value.message;
    this.chatForm.reset();
    this.sendChatMessage(text);
  }

  private scrollChatToBottom() {
    setTimeout(() => {
      if (this.chatScrollContainer) {
        const el = this.chatScrollContainer.nativeElement;
        el.scrollTop = el.scrollHeight;
      }
    }, 80);
  }

  private async sendChatMessage(userText: string) {
    // Add user message
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    this.chatMessages.update(msgs => [
      ...msgs,
      { role: 'user', text: userText, time: timestamp }
    ]);
    this.scrollChatToBottom();

    this.chatLoading.set(true);

    // Construct conversation context to provide to Gemini API
    const contextHistory = this.chatMessages()
      .slice(-6, -1) // Grab some immediate history turns to preserve continuity
      .map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text
      }));

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: contextHistory
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      
      this.chatMessages.update(msgs => [
        ...msgs,
        {
          role: 'assistant',
          text: data.text || "I processed your request, but could not retrieve information.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error('Chat AI failure:', err);
      this.chatMessages.update(msgs => [
        ...msgs,
        {
          role: 'assistant',
          text: "I are experiencing slight difficulties establishing connection with my cognitive core. Please try again, or connect directly through email above!",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      this.chatLoading.set(false);
      this.scrollChatToBottom();
    }
  }
}
