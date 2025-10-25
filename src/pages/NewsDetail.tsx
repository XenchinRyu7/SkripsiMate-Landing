import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, ArrowLeft, Share2, BookmarkPlus, ThumbsUp } from "lucide-react";

const NewsDetail = () => {
  const { slug } = useParams();

  // Data blog posts (sama dengan di News.tsx tapi dengan konten lengkap)
  const blogPosts: { [key: string]: any } = {
    "skripsimate-v1-released": {
      badge: "🚀 Update",
      title: "SkripsiMate v1.0 Released with AI Agents!",
      date: "Dec 24, 2024",
      readTime: "5 min read",
      author: "Saeful Rohman",
      image: "🎉",
      content: `
## Introducing SkripsiMate v1.0 🎉

Kami sangat excited untuk mengumumkan peluncuran resmi **SkripsiMate v1.0**! Setelah berbulan-bulan development dan testing, akhirnya platform AI-powered thesis planner ini siap untuk membantu mahasiswa Indonesia.

### What's New in v1.0?

#### 1. AI Agents Powered by Gemini 2.5 Pro
SkripsiMate dilengkapi dengan AI chatbot yang sangat cerdas. AI ini tidak hanya menjawab pertanyaan, tapi juga memahami konteks project skripsi kamu secara mendalam.

**Key features:**
- Context-aware conversations
- Smart suggestions based on your thesis topic
- Real-time guidance and recommendations
- Natural language processing in Bahasa Indonesia

#### 2. RAG (Retrieval-Augmented Generation)
Dengan teknologi RAG, AI dapat:
- Mengingat seluruh konteks project-mu
- Memberikan saran yang lebih relevan
- Menarik informasi dari knowledge base yang luas
- Memahami hubungan antar steps dalam roadmap

#### 3. Visual Roadmap Canvas
Interactive canvas board yang memungkinkan kamu:
- Drag & drop nodes untuk struktur roadmap
- Visual representation dari thesis progress
- Real-time collaboration (coming soon)
- Export to multiple formats (JSON, Markdown)

#### 4. Smart Progress Tracking
Automatic progress calculation:
- Substep completion → Step progress
- Step progress → Phase completion
- Overall thesis completion percentage
- Timeline predictions based on your pace

### Technical Stack

SkripsiMate dibangun dengan teknologi modern:
- **Frontend:** Next.js 16 + React 19 + TypeScript
- **AI:** Google Gemini 2.5 Pro
- **Database:** Supabase (PostgreSQL)
- **Auth:** Firebase Authentication
- **Canvas:** React Flow
- **Styling:** Tailwind CSS 4

### Open Source & Free

SkripsiMate adalah 100% **open source** dan **gratis**! Kamu bisa:
- Clone dari GitHub
- Self-host dengan API key sendiri
- Customize sesuai kebutuhan
- Contribute ke development

### What's Next?

Kami sedang bekerja untuk fitur-fitur berikut:
- **Team Collaboration:** Share roadmap dengan teman atau dosen
- **Templates Library:** Pre-built roadmap templates untuk berbagai jurusan
- **Mobile App:** Native mobile experience
- **Advanced Analytics:** Deeper insights into your progress
- **Integration:** Connect dengan tools lain (Notion, Google Drive, dll)

### Get Started Today!

Ready untuk mulai merencanakan skripsimu? 

1. Visit [console.skripsimate.wrnd.me](https://console.skripsimate.wrnd.me)
2. Sign up gratis
3. Create your first project
4. Let AI guide you!

### Join Our Community

Punya pertanyaan? Butuh bantuan? Join komunitas kami:
- **Discord:** Chat dengan sesama mahasiswa
- **GitHub:** Contribute atau report issues
- **Twitter:** Follow untuk updates terbaru

---

**Happy thesis planning! 🎓✨**
      `
    },
    "self-host-guide": {
      badge: "📚 Tutorial",
      title: "How to Self-Host SkripsiMate in 10 Minutes",
      date: "Dec 20, 2024",
      readTime: "8 min read",
      author: "Saeful Rohman",
      image: "🛠️",
      content: `
## Self-Hosting SkripsiMate: Complete Guide

Want to host SkripsiMate on your own server? This guide will walk you through the entire process, from setup to deployment.

### Prerequisites

Before we start, make sure you have:
- Node.js 18+ installed
- Git installed
- A Gemini API key (free tier available)
- Firebase account (free tier)
- Supabase account (free tier)

### Step 1: Clone the Repository

\`\`\`bash
git clone https://github.com/XenchinRyu7/SkripsiMate.git
cd SkripsiMate
npm install
\`\`\`

### Step 2: Get Your API Keys

#### Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key

#### Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication → Email/Password
4. Copy your Firebase config

#### Supabase Setup
1. Go to [Supabase](https://supabase.com/)
2. Create a new project
3. Go to Settings → API
4. Copy the URL and anon key

### Step 3: Configure Environment Variables

Create a \`.env.local\` file:

\`\`\`env
# Gemini AI
VITE_GEMINI_API_KEY=your_gemini_key_here

# Firebase
VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id

# Supabase
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
\`\`\`

### Step 4: Setup Database

Run these SQL commands in Supabase SQL Editor:

\`\`\`sql
-- Create projects table
CREATE TABLE projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create roadmap_nodes table
CREATE TABLE roadmap_nodes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  node_data JSONB NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_roadmap_nodes_project_id ON roadmap_nodes(project_id);
\`\`\`

### Step 5: Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit \`http://localhost:5173\` and you're good to go!

### Step 6: Deploy to Production

#### Option A: Vercel (Recommended)
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

#### Option B: Netlify
\`\`\`bash
npm run build
# Upload dist folder to Netlify
\`\`\`

#### Option C: Docker
\`\`\`bash
docker build -t skripsimate .
docker run -p 3000:3000 skripsimate
\`\`\`

### Troubleshooting

**Issue: API key not working**
- Make sure you've enabled Gemini API in Google Cloud
- Check if you've set the correct environment variable name

**Issue: Firebase auth not working**
- Verify Firebase config is correct
- Enable Email/Password authentication in Firebase Console

**Issue: Database connection error**
- Check Supabase URL and key
- Verify RLS (Row Level Security) policies

### Cost Estimation

With free tiers:
- **Gemini API:** 60 requests/minute (free)
- **Firebase:** 50,000 reads/day (free)
- **Supabase:** 500MB database (free)
- **Vercel:** Unlimited hobby projects (free)

**Total cost: $0/month** for moderate usage!

### Next Steps

- Configure custom domain
- Setup analytics
- Add more AI models
- Customize the UI

---

Need help? Join our [Discord community](https://discord.gg/skripsimate)!
      `
    },
    "ai-prompts-tips": {
      badge: "💡 Tips",
      title: "10 Best Prompts untuk AI Agents",
      date: "Dec 18, 2024",
      readTime: "4 min read",
      author: "Community",
      image: "✨",
      content: `
## Master AI Agents: 10 Best Prompts

AI Agents di SkripsiMate sangat powerful, tapi hasil yang kamu dapat sangat bergantung pada cara kamu berkomunikasi. Berikut 10 prompt terbaik dari power users kami!

### 1. Be Specific About Your Context

**❌ Bad:** "Bantu aku dengan skripsi"

**✅ Good:** "Saya mahasiswa Teknik Informatika semester 7, mau buat skripsi tentang machine learning untuk prediksi cuaca. Timeline saya 6 bulan. Bantu saya membuat roadmap yang realistis."

### 2. Ask for Structured Outputs

**❌ Bad:** "Apa aja yang harus aku lakuin?"

**✅ Good:** "Buatkan breakdown tahapan penelitian dalam format: Phase → Steps → Substeps dengan estimasi waktu untuk masing-masing."

### 3. Request Explanations

**❌ Bad:** "Tambahin data preprocessing"

**✅ Good:** "Jelaskan kenapa data preprocessing penting untuk project machine learning saya, dan berikan 3-5 substep yang perlu dilakukan."

### 4. Iterate and Refine

**✅ Good approach:**
1. "Buatkan roadmap awal untuk skripsi NLP saya"
2. "Perbaiki bagian data collection, saya punya akses ke Twitter API"
3. "Tambahkan milestone untuk model evaluation"

### 5. Ask for Alternatives

**✅ Good:** "Untuk tahap model selection, apa ada alternatif selain LSTM? Jelaskan pros/cons masing-masing untuk kasus sentiment analysis."

### 6. Request Resource Recommendations

**✅ Good:** "Untuk tahap literature review tentang deep learning, rekomendasi paper atau buku apa yang sebaiknya saya baca? Prioritaskan yang paling recent (2022-2024)."

### 7. Get Time Estimates

**✅ Good:** "Berapa lama waktu yang realistis untuk tahap data labeling jika saya punya 10,000 tweets dan bekerja 3 jam per hari?"

### 8. Ask for Quality Checks

**✅ Good:** "Review roadmap saya dan identifikasi:
1. Tahapan yang mungkin saya lewatkan
2. Timeline yang terlalu optimis
3. Dependencies yang belum jelas"

### 9. Request Prioritization

**✅ Good:** "Dari 15 substeps dalam tahap Implementation, mana yang paling critical dan harus saya kerjakan dulu? Urutkan berdasarkan prioritas dan dependencies."

### 10. Learn Best Practices

**✅ Good:** "Apa best practices untuk dokumentasi kode dalam project machine learning? Berikan template atau struktur yang bisa saya follow."

### Bonus Tips 🎯

#### Use Follow-up Questions
Jangan ragu untuk menggali lebih dalam:
- "Bisa jelaskan lebih detail tentang...?"
- "Apa contoh konkretnya?"
- "Bagaimana jika saya punya constraint X?"

#### Provide Feedback
Bantu AI memahami preferensimu:
- "Terlalu teknis, bisa disederhanakan?"
- "Ini bagus, tapi saya butuh lebih banyak detail untuk bagian Y"
- "Perfect! Lanjutkan dengan format yang sama"

#### Reference Previous Context
AI ingat conversation history:
- "Berdasarkan roadmap yang kita diskusikan tadi..."
- "Sesuai dengan timeline 6 bulan yang saya mention..."

### Common Mistakes to Avoid ⚠️

1. **Too vague:** "Bantu dong"
2. **Too long:** Jangan tulis essay, fokus pada poin utama
3. **Multiple questions:** Pecah jadi beberapa prompt terpisah
4. **No context:** AI perlu tau background kamu

### Example Perfect Conversation Flow

\`\`\`
You: Saya mahasiswa Sistem Informasi, mau bikin skripsi 
tentang aplikasi mobile untuk UMKM. Timeline 5 bulan. 
Buatkan roadmap awal.

AI: [Generates initial roadmap]

You: Bagus! Untuk tahap User Research, bisa dipecah 
jadi substeps yang lebih detail? Saya target interview 
20 UMKM.

AI: [Provides detailed breakdown]

You: Perfect. Sekarang untuk tahap Development, saya 
pakai React Native. Apa ada tahapan spesifik yang 
perlu ditambahkan?

AI: [Suggests React Native specific steps]
\`\`\`

---

**Practice makes perfect!** Semakin sering kamu interact dengan AI, semakin kamu paham cara communicate yang efektif.

Share prompt favorit kamu di [Discord community](https://discord.gg/skripsimate)! 💬
      `
    },
    "success-story-ahmad": {
      badge: "✨ Success Story",
      title: "Dari Bingung ke Lulus: Story Ahmad dari ITB",
      date: "Dec 15, 2024",
      readTime: "6 min read",
      author: "Ahmad Fauzi",
      image: "🎓",
      content: `
## Journey Ahmad: Lulus dalam 5 Bulan dengan SkripsiMate

Halo! Nama saya Ahmad Fauzi, mahasiswa Teknik Informatika ITB angkatan 2019. Ini adalah story saya tentang bagaimana SkripsiMate membantu saya menyelesaikan skripsi dari stuck total sampai defense dengan nilai A.

### Background: The Struggle Was Real

September 2024, saya sudah semester 10. Skripsi saya tentang "Deep Learning untuk Deteksi Dini Penyakit Tanaman" belum jalan sama sekali. Saya bingung harus mulai dari mana, timeline berantakan, dan dosen pembimbing mulai concerned.

**Masalah utama saya:**
- Scope terlalu lebar, gak fokus
- Gak tau harus ngapain dulu
- Sering kehilangan track progress
- Takut ketinggalan deadline

### November: Menemukan SkripsiMate

Teman saya recommend SkripsiMate. Awalnya skeptis - "masa sih AI bisa bantu?". Tapi karena desperate, saya coba.

#### Week 1: Planning Phase
Pertama kali input judul dan konteks di SkripsiMate:
- Judul: "Implementasi CNN untuk Deteksi Penyakit pada Daun Tomat"
- Jurusan: Teknik Informatik
- Timeline: 5 bulan (aggressive, saya tau)
- Konteks tambahan: Ada akses ke dataset PlantVillage, familiar dengan PyTorch

**AI generated roadmap dengan:**
- 4 Phases: Research → Data Prep → Implementation → Writing
- 23 Steps total
- 87 Substeps yang detail banget
- Estimasi waktu per step

**Mind blown moment:** AI suggest steps yang bahkan gak kepikiran sama saya, seperti "Validate image quality" dan "Setup experiment tracking with Weights & Biases".

#### Week 2-3: Refinement
Saya chat berkali-kali dengan AI untuk refine roadmap:

\`\`\`
Me: "Dataset saya unbalanced, ada saran?"

AI: "Saya tambahkan substeps untuk:
- Data augmentation techniques
- Class weighting strategies  
- SMOTE for image data
- Stratified split validation"
\`\`\`

Setiap saran AI disertai penjelasan WHY, jadi saya belajar sambil planning.

### December - January: Execution

Ini fase paling intense. Tapi dengan roadmap yang jelas, saya tau persis apa yang harus dikerjakan setiap hari.

**Routine saya:**
1. **Pagi:** Check roadmap, fokus 1-2 substeps
2. **Siang:** Eksekusi, sambil chat AI kalau stuck
3. **Sore:** Update progress, centang substeps selesai
4. **Malam:** Review next day tasks

**Example conversation:**

\`\`\`
Me: "Model saya overfit, accuracy training 95% 
tapi validation cuma 60%"

AI: "Classic overfitting. Coba:
1. Tambah dropout layers (0.3-0.5)
2. Implement data augmentation
3. Reduce model complexity
4. Add L2 regularization
5. Use early stopping

Check substep 'Model Optimization' di roadmap-mu, 
sudah ada detail untuk each approach."
\`\`\`

**The Game Changer:** Real-time progress tracking. Setiap substep selesai, saya langsung tau:
- Phase completion: 45% → 58% → 72%
- Estimated time remaining
- Next critical tasks

Ini bikin saya tetap motivated karena bisa **SEE** progress clearly.

### February: The Final Push

Phase Writing sempat bikin saya overwhelm. Tapi roadmap SkripsiMate break down jadi:
- Abstract
- Introduction (dengan substeps: background, problem, objectives)
- Literature Review (organized by topic)
- Methodology
- Results
- Discussion
- Conclusion

**AI help untuk writing:**
\`\`\`
Me: "Aku stuck nulis bagian Methodology"

AI: "Struktur Methodology yang baik untuk ML research:
1. Dataset Description (source, size, classes)
2. Preprocessing Pipeline (step by step)
3. Model Architecture (diagram + explanation)
4. Training Configuration (optimizer, loss, etc)
5. Evaluation Metrics (why these metrics)

Aku buatkan outline detail untuk kamu?"
\`\`\`

### March 2025: Defense Day

**Results:**
- **Model Performance:** 92% accuracy, 89% F1-score
- **Thesis:** 87 pages, well-structured
- **Defense:** Nilai A, dosen impressed dengan methodology yang detail
- **Comments dari penguji:** "Penelitian yang sistematis dan well-documented"

### What I Learned

#### 1. **Planning is Everything**
Dulu saya langsung coding tanpa plan. Dengan roadmap yang jelas, gak ada waktu terbuang.

#### 2. **Break Down Complex Tasks**
"Implement deep learning model" sounds scary. "Setup PyTorch environment" sounds doable. SkripsiMate taught me ini.

#### 3. **AI as Accountability Partner**
Track progress di canvas board bikin saya gak bisa bohong sama diri sendiri.

#### 4. **Iterate, Don't Perfect**
Roadmap bukan batu. Saya revise berkali-kali based on actual situation. SkripsiMate bikin ini mudah.

### Tips for Fellow Students

1. **Start Early:** Saya wish saya nemuin SkripsiMate 2 bulan lebih cepat
2. **Be Honest with Timeline:** Better realistic dari awal
3. **Use AI Actively:** Chat, tanya, refine - jangan passive
4. **Celebrate Small Wins:** Every substep done is progress
5. **Sync with Dosen:** Show roadmap ke dosen, mereka appreciate planning yang clear

### The Numbers

- **Timeline:** 5 bulan (Nov - Mar)
- **Total substeps:** 87
- **AI conversations:** 200+ messages
- **Roadmap revisions:** 15 times
- **Final grade:** A
- **Stress level:** Manageable! 😊

### Final Words

SkripsiMate bukan magic wand. Platform ini gak ngerjain skripsi untuk kamu. But it gives you:
- Clear direction
- Structured approach  
- Smart guidance
- Accountability system

Dan itu exactly yang saya butuhin.

Kalau saya bisa lulus dengan timeline aggressive dari posisi stuck total, kamu juga pasti bisa. **Ayo mulai rencanakan skripsimu sekarang!**

---

**Connect with me:**
- LinkedIn: Ahmad Fauzi
- Email: ahmad.fauzi@students.itb.ac.id

Questions? Drop di [Discord community](https://discord.gg/skripsimate)!
      `
    },
    "advanced-canvas": {
      badge: "📊 Tutorial",
      title: "Advanced Canvas Techniques",
      date: "Dec 12, 2024",
      readTime: "7 min read",
      author: "Saeful Rohman",
      image: "🎨",
      content: `
## Master the Canvas: Advanced Techniques

Canvas board adalah heart dari SkripsiMate. Dengan menguasai advanced techniques ini, kamu bisa maximize productivity dan create roadmap yang lebih powerful.

### 1. Keyboard Shortcuts ⌨️

#### Navigation
- **Space + Drag:** Pan canvas
- **Ctrl + Scroll:** Zoom in/out
- **Ctrl + 0:** Fit view to all nodes
- **Ctrl + F:** Focus search box

#### Node Operations
- **Ctrl + C:** Copy selected node
- **Ctrl + V:** Paste node
- **Ctrl + D:** Duplicate node
- **Delete:** Remove selected node
- **Ctrl + Z:** Undo
- **Ctrl + Shift + Z:** Redo

#### Selection
- **Ctrl + A:** Select all nodes
- **Shift + Click:** Multi-select nodes
- **Ctrl + Click:** Toggle node selection
- **Alt + Drag:** Box select

### 2. Multi-Select Power Moves 🎯

#### Bulk Operations
Select multiple nodes untuk:
- **Move together:** Maintain relative positions
- **Style together:** Apply same color/style
- **Delete together:** Clean up multiple items
- **Connect together:** Create multiple edges at once

#### Example Use Case
Punya 5 substeps dalam "Data Collection"? Select all → Right click → Group → Apply blue color. Now they're visually connected!

### 3. Node Organization Patterns 📐

#### The Waterfall Pattern
Best untuk sequential processes:
\`\`\`
Research
  ↓
Data Collection
  ↓
Data Processing
  ↓
Model Building
  ↓
Evaluation
\`\`\`

#### The Swim Lane Pattern
Best untuk parallel workstreams:
\`\`\`
[Backend Dev]  [Frontend Dev]  [Database]
     ↓              ↓              ↓
   Tasks          Tasks          Tasks
     ↓              ↓              ↓
Integration Testing
\`\`\`

#### The Mind Map Pattern
Best untuk brainstorming:
\`\`\`
          Skripsi
         /   |   \\
        /    |    \\
   Research  Dev  Writing
    / | \\   / | \\   / | \\
   ... ... ... ... ... ...
\`\`\`

### 4. Custom Node Styling 🎨

#### Color Coding System
Buat visual hierarchy dengan colors:
- **🔴 Red:** Critical/blocking tasks
- **🟡 Yellow:** In progress
- **🟢 Green:** Completed
- **🔵 Blue:** Optional/nice-to-have
- **⚪ Gray:** Not started

#### Priority Borders
- **Thick border:** High priority
- **Dashed border:** Low priority
- **Double border:** Milestone

### 5. Smart Edge Connections 🔗

#### Connection Types
- **Solid line:** Direct dependency (A must finish before B)
- **Dashed line:** Soft dependency (A should finish before B)
- **Dotted line:** Related but not dependent

#### Arrow Styles
- **Normal arrow:** Sequential flow
- **Diamond arrow:** Decision point
- **Circle end:** Output/deliverable

### 6. Layout Algorithms 🤖

SkripsiMate offers automatic layouts:

#### Hierarchical (Dagre)
Best for: Thesis roadmaps, project timelines
- Top to bottom flow
- Automatic spacing
- Minimize edge crossings

\`\`\`javascript
// Trigger via right-click → Auto Layout → Dagre
\`\`\`

#### Force-Directed (D3 Force)
Best for: Concept maps, relationship diagrams
- Natural clustering
- Dynamic positioning
- Shows relationships clearly

#### Tree Layout
Best for: Breakdown structures (WBS)
- Parent-child relationships
- Equal spacing
- Balanced structure

### 7. Annotations & Notes 📝

#### Adding Context to Nodes
Right-click node → Add Note

**Use cases:**
- Requirements checklist
- Resources needed
- Links to documents
- Time estimates
- Blocker information

#### Example:
\`\`\`
Node: "Data Collection"
Note: 
- Need: Twitter API access
- Estimated: 2 weeks
- Resources: Dataset paper, scraping script
- Blocker: Waiting for API approval
\`\`\`

### 8. Export Strategies 💾

#### JSON Export
Best for:
- Backup
- Version control
- Sharing with tools
- Programmatic processing

\`\`\`json
{
  "nodes": [...],
  "edges": [...],
  "metadata": {...}
}
\`\`\`

#### Markdown Export  
Best for:
- Documentation
- Sharing with dosen
- Blog posts
- Reports

\`\`\`markdown
# Thesis Roadmap

## Phase 1: Research
- Step 1.1: Literature Review
  - Substep: Search papers
  - Substep: Read & summarize
...
\`\`\`

#### Image Export
Best for:
- Presentations
- Posters
- Quick sharing

**Tip:** Set high DPI for print quality!

### 9. Progressive Disclosure 👁️

Manage complexity dengan collapsible sections:

#### Level 1: Phases Only
\`\`\`
[Research] → [Development] → [Writing]
\`\`\`

#### Level 2: Expand Active Phase
\`\`\`
[Research]
  → Literature Review
  → Problem Definition
  → Methodology Design
[Development] → [Writing]
\`\`\`

#### Level 3: Full Detail
\`\`\`
[Research]
  → Literature Review
      → Search databases
      → Read papers
      → Summarize findings
  ...
\`\`\`

**Control:** Double-click node to toggle expand/collapse

### 10. Performance Optimization ⚡

#### For Large Roadmaps (100+ nodes):

1. **Use Virtualization:**
   - Only render visible nodes
   - Lazy load node details

2. **Simplify Edges:**
   - Hide labels for small zoom levels
   - Use straight edges instead of bezier

3. **Chunk Loading:**
   - Load phases on-demand
   - Collapse completed sections

4. **Smart Zoom:**
   - High detail at high zoom
   - Simplified view at low zoom

### 11. Collaboration Tips 👥

#### Before Sharing:
- [ ] Add clear phase/step labels
- [ ] Use consistent colors
- [ ] Add notes for context
- [ ] Remove personal notes
- [ ] Export to universal format

#### Real-time Collaboration (Coming Soon):
- Multiplayer cursors
- Live updates
- Conflict resolution
- Comment threads

### 12. Template Library 📚

Start dengan templates untuk:
- Software Engineering thesis
- Data Science projects
- Literature Review
- Experimental research
- Industry projects

**Access:** File → New from Template

### Bonus: Productivity Workflow 🚀

My personal workflow:

**Morning:**
1. Open SkripsiMate
2. Review today's tasks (filtered by deadline)
3. Focus on 2-3 high-priority nodes

**Work Session:**
1. Set timer (Pomodoro: 25 min)
2. Focus on 1 substep
3. Update progress
4. Take break

**Evening:**
1. Check completed items
2. Plan tomorrow's focus
3. Adjust estimates if needed
4. Export backup

---

**Master these techniques** dan canvas board akan jadi powerful tool yang bikin thesis planning jadi effortless!

Questions? Join [Discord](https://discord.gg/skripsimate) untuk live canvas demos!
      `
    },
    "productivity-hacks": {
      badge: "🔥 Tips",
      title: "5 Productivity Hacks for Thesis Writing",
      date: "Dec 10, 2024",
      readTime: "5 min read",
      author: "Community",
      image: "⚡",
      content: `
## 5 Productivity Hacks That Actually Work

Based on feedback dari 1000+ users SkripsiMate, ini adalah productivity hacks yang paling effective untuk thesis writing. No fluff, just practical tips!

### Hack #1: The 2-Minute Rule ⏰

**Concept:** If a substep takes < 2 minutes, do it NOW.

**Example:**
- Update progress tracker → Do now
- Send quick email to dosen → Do now
- Download a paper → Do now
- Add note to canvas → Do now

**Why it works:**
- Prevents tiny tasks from piling up
- Maintains momentum
- Reduces mental load
- Quick wins boost motivation

**In SkripsiMate:**
Filter tasks by estimated time → Knock out all 2-minute tasks in one sitting.

### Hack #2: Time Boxing dengan Rewards 🎁

**Setup:**
\`\`\`
Work Block (50 min)
  → Coffee Break (10 min)
Work Block (50 min)
  → Snack Break (10 min)
Work Block (50 min)
  → Longer Break (30 min)
\`\`\`

**Rules:**
1. Set timer (use Focus mode di SkripsiMate)
2. NO distractions during work block
3. Reward ONLY after completing block
4. If distracted → restart timer

**Reward ideas:**
- ☕ Coffee/tea
- 🎮 5 minutes of gaming
- 📱 Social media check
- 🍫 Snack
- 🚶 Short walk

**Why it works:**
- Creates positive reinforcement loop
- Makes breaks guilt-free
- Maintains energy levels
- Prevents burnout

### Hack #3: The "Done is Better than Perfect" Mindset 🎯

**Problem:** Perfectionism = procrastination

**Solution:** Version-based approach

#### First Draft: Vomit Draft
Goal: Get ideas out, no matter how messy
- Don't edit while writing
- Skip sections you're stuck on
- Use placeholders: [INSERT DATA HERE]
- Speed > Quality

#### Second Draft: Structure Draft
Goal: Organize and flow
- Rearrange sections
- Add transitions
- Fill placeholders
- Check logic

#### Third Draft: Polish Draft
Goal: Clarity and correctness
- Fix grammar
- Improve sentences
- Add citations
- Format properly

**In SkripsiMate:**
Create substeps for each draft version:
\`\`\`
Writing Chapter 3
  → First draft (2 days)
  → Structure pass (1 day)
  → Polish pass (1 day)
\`\`\`

### Hack #4: The Accountability System 🤝

**Setup your accountability framework:**

#### Level 1: Self Accountability
- Daily checklist di SkripsiMate
- Track completion rate
- Weekly self-review

#### Level 2: Peer Accountability
- Find accountability buddy
- Daily check-in (5 min)
- Share progress screenshots
- Celebrate wins together

#### Level 3: Public Accountability
- Post progress di social media
- Join study group
- Weekly progress updates
- Commit to deadline publicly

**Example Check-in Format:**
\`\`\`
Yesterday: ✅ Completed data preprocessing
Today: 🎯 Train baseline model
Blocker: ⚠️ Need more GPU credits
\`\`\`

**SkripsiMate Feature:**
Export progress report → Share with accountability partner

### Hack #5: The Energy Mapping Strategy 🔋

**Concept:** Match task difficulty with energy levels

#### Map Your Energy:
Track for 1 week:
- When are you most focused? (typically morning)
- When do you feel creative? (often evening)
- When are you sluggish? (post-lunch slump)

#### Task Categories:
**High Energy Tasks (A):**
- Writing complex sections
- Debugging code
- Data analysis
- Problem solving

**Medium Energy Tasks (B):**
- Literature review
- Formatting
- Making figures
- Code refactoring

**Low Energy Tasks (C):**
- Organizing references
- Updating progress
- Routine emails
- File management

#### Schedule Template:
\`\`\`
🌅 Morning (High Energy)
08:00 - 12:00 → A Tasks

🌞 Afternoon (Medium Energy)  
13:00 - 17:00 → B Tasks

🌙 Evening (Variable Energy)
19:00 - 22:00 → C Tasks or A Tasks (if night owl)
\`\`\`

**In SkripsiMate:**
Tag tasks with energy level → Filter by current energy → Always have appropriate tasks ready

---

## Combining All Hacks: The Ultimate Day

\`\`\`
08:00 - 08:30 → Review canvas, plan day (C task)
08:30 - 09:20 → Deep work: Write methodology (A task)
09:20 - 09:30 → Coffee reward ☕

09:30 - 10:20 → Deep work: Code implementation (A task)
10:20 - 10:30 → Walk reward 🚶

10:30 - 11:20 → Deep work: Run experiments (A task)
11:20 - 11:30 → Snack reward 🍪

11:30 - 12:00 → Knock out 2-minute tasks (C tasks)
12:00 - 13:00 → Lunch break 🍽️

13:00 - 13:50 → Literature review (B task)
13:50 - 14:00 → Music break 🎵

14:00 - 14:50 → Format references (B task)
14:50 - 15:00 → Social media reward 📱

15:00 - 15:30 → Update progress, chat with buddy
15:30 - 16:00 → Plan tomorrow, organize files (C task)

16:00 → Done for the day! 🎉
\`\`\`

---

## Bonus Tips 💡

### Prevent Burnout:
1. **One day off per week:** Completely thesis-free
2. **Hard stop time:** No work after 8 PM
3. **Exercise daily:** Even 15 minutes helps
4. **Sleep 7-8 hours:** Non-negotiable

### Stay Motivated:
1. **Visualize finish line:** Print thesis cover page, put on wall
2. **Join community:** Discord dengan sesama mahasiswa
3. **Track wins:** Write down daily accomplishments
4. **Reward milestones:** Big reward for each phase completed

### Emergency Mode (Deadline approaching):
1. **Cut scope:** Focus on MVP thesis
2. **Ask for help:** Don't suffer alone
3. **Communicate:** Update dosen about timeline
4. **Prioritize ruthlessly:** Use Must/Should/Could framework

---

## Your Turn!

Try ONE hack this week:
- [ ] Implement 2-minute rule
- [ ] Set up time boxing with rewards
- [ ] Start first draft (no editing!)
- [ ] Find accountability buddy
- [ ] Map your energy levels

Then try another next week. Small consistent improvements > big dramatic changes!

---

**Share your productivity hacks** di [Discord community](https://discord.gg/skripsimate)!

What works for you? What doesn't? Let's learn together! 🚀
      `
    }
  };

  // Ambil blog post berdasarkan slug, atau tampilkan post pertama sebagai default
  const post = blogPosts[slug || "skripsimate-v1-released"];

  if (!post) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="pt-24 pb-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The article you're looking for doesn't exist.
            </p>
            <Button asChild>
              <Link to="/news">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to News
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Parse markdown content menjadi sections
  const formatContent = (content: string) => {
    const lines = content.trim().split('\n');
    return lines.map((line, index) => {
      // Headers
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-3xl font-bold mt-12 mb-4">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-2xl font-bold mt-8 mb-3">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('#### ')) {
        return <h4 key={index} className="text-xl font-bold mt-6 mb-2">{line.replace('#### ', '')}</h4>;
      }
      // Lists
      if (line.startsWith('- ')) {
        return (
          <li key={index} className="ml-6 mb-2 text-muted-foreground">
            {line.replace('- ', '')}
          </li>
        );
      }
      // Code blocks (simple detection)
      if (line.startsWith('```')) {
        return <div key={index} className="my-4" />;
      }
      if (line.trim().startsWith('//') || line.trim().startsWith('npm ') || line.trim().startsWith('git ')) {
        return (
          <code key={index} className="block bg-muted px-4 py-2 rounded text-sm font-mono">
            {line}
          </code>
        );
      }
      // Bold text
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
            {parts.map((part, i) => 
              i % 2 === 0 ? part : <strong key={i} className="font-bold text-foreground">{part}</strong>
            )}
          </p>
        );
      }
      // Horizontal rule
      if (line === '---') {
        return <hr key={index} className="my-8 border-border" />;
      }
      // Regular paragraph
      if (line.trim()) {
        return <p key={index} className="mb-4 text-muted-foreground leading-relaxed">{line}</p>;
      }
      return null;
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        {/* Back Button */}
        <div className="max-w-4xl mx-auto mb-8">
          <Button variant="ghost" asChild>
            <Link to="/news">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to News
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <article className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              {post.badge}
            </Badge>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>
            
            {/* Meta Information */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-8">
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <BookmarkPlus className="h-4 w-4" />
                Save
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <ThumbsUp className="h-4 w-4" />
                Like
              </Button>
            </div>
          </div>

          {/* Hero Image/Icon */}
          <div className="mb-12">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/10 to-primary-dark/10 h-96 flex items-center justify-center">
              <span className="text-9xl">{post.image}</span>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            {formatContent(post.content)}
          </div>

          {/* Call to Action */}
          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary-dark/5 border border-primary/10 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Thesis Journey?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of students using SkripsiMate to plan and execute their thesis.
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary-dark"
              onClick={() => window.open("https://console.skripsimate.wrnd.me", "_blank")}
            >
              Get Started Free
            </Button>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default NewsDetail;

