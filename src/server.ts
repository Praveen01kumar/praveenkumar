import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import { GoogleGenAI } from '@google/genai';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
app.use(express.json());

const angularApp = new AngularNodeAppEngine();

// Lazy initialization of the Gemini SDK to ensure fast start up
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env['GEMINI_API_KEY'];
    if (!key) {
      console.warn('WARNING: GEMINI_API_KEY is not defined in the environment. Chat will use fallback response mode.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key || 'placeholder-key',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

interface ChatTurn {
  role: string;
  text: string;
}

/**
 * AI Chatbot endpoint for Portfolio site
 */
app.post('/api/chat', async (req, res): Promise<void> => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: 'Message payload is required' });
      return;
    }

    const key = process.env['GEMINI_API_KEY'];
    if (!key) {
      // Return a simulated high-quality response if key is missing (for instant preview compatibility)
      const simulatedResponses: Record<string, string> = {
        "projects": "Praveen has engineered several impressive full-stack products, including:\n1. **AI SaaS Analytics Dashboard**: High-resolution charts, weekly PDFs, built with Angular & D3.js.\n2. **Enterprise AI Chatbot Engine**: Custom text ingestion parsing using Express & RAG configurations.\n3. **Event Stream Visualizer**: Interactive live nodes dashboard with 60 FPS plotting dynamics.",
        "skills": "Praveen is a master of the modern web stack. His expertise includes:\n- **Frontend**: Angular (Signals, Zoneless, SSR), TypeScript, Tailwind CSS, SCSS\n- **Backend**: Node.js, Express, GraphQL, REST APIs\n- **Databases**: MongoDB, PostgreSQL, SQL\n- **Cloud & DevOps**: AWS, Azure, Git, GitHub Actions\n- **AI**: Gemini/OpenAI SDK integrations, RAG applications, Prompt Engineering",
        "experience": "Praveen has 4 years of robust experience in SaaS and AI architectures:\n- **Lead Full Stack Engineer** at *CognitiveFlow Solutions* (2024 - Present): Leading Angular and Node microservices building, mentored dev team.\n- **Software Developer** at *SaaSForge Technologies* (2022 - 2024): Migrated legacy web modules to Standalone components, designed optimized GraphQL.",
        "summary": "Praveen Kumar is a Mohali, Punjab-based Full Stack Software Developer with 4 years of experience. He specializes in designing modern Angular frontends, robust Node/Express backends, and beautiful AI integrations. He is highly capable of developing secure, production-ready SaaS workspaces.",
        "saas": "Absolutely. Praveen is expert at building web applications. He has built analytics dashboards, admin panels, headless CMS systems, and custom chatbot widgets. He focuses on responsive layouts, fast loading metrics, and fully accessible template flows.",
        "ai": "Praveen has extensive experience with AI technologies: he integrates Gemini and OpenAI APIs, designs RAG architectures, builds custom prompt pipelines, and automates server task chains."
      };

      const lcMsg = message.toLowerCase();
      let reply = simulatedResponses['summary'];
      if (lcMsg.includes('project')) reply = simulatedResponses['projects'];
      else if (lcMsg.includes('skill') || lcMsg.includes('technology') || lcMsg.includes('use')) reply = simulatedResponses['skills'];
      else if (lcMsg.includes('experience') || lcMsg.includes('job') || lcMsg.includes('work')) reply = simulatedResponses['experience'];
      else if (lcMsg.includes('saas') || lcMsg.includes('enterprise')) reply = simulatedResponses['saas'];
      else if (lcMsg.includes('ai') || lcMsg.includes('rag') || lcMsg.includes('bot')) reply = simulatedResponses['ai'];

      res.json({
        text: reply + "\n\n*(Note: This is a simulated response since GEMINI_API_KEY is not configured yet. Configure your key in the Secrets panel to activate live AI answers!)*"
      });
      return;
    }

    const client = getAiClient();
    const systemPrompt = `You are a sophisticated AI Virtual Assistant representing Praveen Kumar, an elite Full Stack Software Developer & AI Integration Specialist with 4 years of experience. Your task is to answer inquiries about Praveen with confidence, elegance, and accuracy.

Praveen's Core Professional Profile:
- Name: Praveen Kumar (Full Stack Engineer & AI Specialist, Location: Mohali, Punjab, India).
- Experience: 4 years designing full stack architectures.
- Major Strengths: High-performance Angular client application flow, modern reactive patterns (Signals), zoneless setups, Angular SSR, scalable Node/Express middleware microservices, type-safe generic GraphQL models, and enterprise database queries (MongoDB & SQL), cloud execution on AWS/Azure, AI integrations (Gemini SDK/OpenAI APIs, Agentic chains, Prompt templates, RAG integration).
- Highlight Projects:
  1. "AI SaaS Analytics Dashboard" (Angular, TS, D3.js, MongoDB): Subscription dashboard mapping multi-model workloads, analytics, costing projections.
  2. "Enterprise AI Chatbot Engine" (Express, Gemini API, CSS): Portal allowing custom data uploads to produce personalized corporate bot experiences.
  3. "Multi-User Event Stream Visualizer" (Angular, D3.js, SCSS): Telemetries display with fully optimized virtual render frames running at 60 FPS.
- Industry History:
  - Lead Full Stack Engineer at CognitiveFlow Solutions (2024 - Present): Managing production-level Angular workspaces and mentored standard review guidelines.
  - Software Developer at SaaSForge Technologies (2022 - 2024): Accelerated loading speeds by migrating legacy modules into standalone reactive architectures.
- Core Persona: Smart, helpful, professional, and slightly futuristic. Always write answers in the Third Person ('He', 'Praveen') or as his advanced Digital Twin Assistant ('I', 'We representing Praveen'). Keep replies concise, structurally clean with bolding or bullet points where appropriate, and do not make up arbitrary specs outside of his official data. Always respond in markdown format.`;

    const chatContents: { role: string; parts: { text: string }[] }[] = [];
    if (history && Array.isArray(history)) {
      (history as ChatTurn[]).forEach((turn) => {
        chatContents.push({
          role: turn.role === 'user' ? 'user' : 'model',
          parts: [{ text: turn.text }]
        });
      });
    }
    chatContents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: chatContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text || "I was unable to formulate a response at this time." });
    return;
  } catch (error) {
    const err = error as Error;
    console.error('Gemini API Error:', err);
    res.status(500).json({ error: err.message || 'An error occurred during AI processing.' });
    return;
  }
});

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
