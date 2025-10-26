import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Layout, Zap, Share2, CheckCircle } from "lucide-react";

const Features = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-24 pb-16 px-4">
        {/* Hero */}
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-up">
            Fitur Lengkap untuk Thesis Planning
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Semua yang kamu butuhkan untuk menyelesaikan skripsi, dalam satu platform
          </p>
        </div>

        {/* Feature Tabs */}
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="ai-agents" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-12">
              <TabsTrigger value="ai-agents">
                <Brain className="h-4 w-4 mr-2" />
                AI Agents
              </TabsTrigger>
              <TabsTrigger value="canvas">
                <Layout className="h-4 w-4 mr-2" />
                Visual Canvas
              </TabsTrigger>
              <TabsTrigger value="generation">
                <Zap className="h-4 w-4 mr-2" />
                Smart Generation
              </TabsTrigger>
              <TabsTrigger value="export">
                <Share2 className="h-4 w-4 mr-2" />
                Export & Share
              </TabsTrigger>
              <TabsTrigger value="tracking">
                <CheckCircle className="h-4 w-4 mr-2" />
                Progress Tracking
              </TabsTrigger>
            </TabsList>

            {/* AI Agents Tab */}
            <TabsContent value="ai-agents" className="space-y-8">
              <div className="glass-card p-8 rounded-2xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-4">🧠 AI Agents</h2>
                    <p className="text-muted-foreground mb-6">
                      Chatbot cerdas yang memahami konteks project-mu dengan teknologi RAG (Retrieval-Augmented Generation)
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-primary text-sm">✓</span>
                        </div>
                        <div>
                          <h3 className="font-semibold">Context-aware Chat</h3>
                          <p className="text-sm text-muted-foreground">AI pahami seluruh project-mu dengan RAG technology</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-primary text-sm">✓</span>
                        </div>
                        <div>
                          <h3 className="font-semibold">Natural Language Commands</h3>
                          <p className="text-sm text-muted-foreground">Tanya dalam bahasa natural, AI akan paham</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-gray-400 text-sm">🚧</span>
                        </div>
                        <div>
                          <h3 className="font-semibold flex items-center gap-2">
                            Smart Suggestions 
                            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">Coming Soon</span>
                          </h3>
                          <p className="text-sm text-muted-foreground">AI suggest missing steps, resources, dan timeline realistis</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                      <p className="text-sm">
                        <strong>Powered by:</strong> Gemini 2.5 Pro with RAG
                      </p>
                    </div>
                  </div>
                  <div className="glass-card p-6 rounded-xl">
                    <div className="space-y-3 text-sm">
                      <div className="bg-background/50 p-3 rounded-lg">
                        <p className="text-muted-foreground">You: "Apa yang harus saya lakukan setelah literature review?"</p>
                      </div>
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <p className="text-foreground">AI: "Berdasarkan roadmap-mu, setelah literature review kamu bisa mulai:</p>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                          <li>Define research methodology</li>
                          <li>Prepare data collection instruments</li>
                          <li>Get approval dari dosen pembimbing</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Visual Canvas Tab */}
            <TabsContent value="canvas" className="space-y-8">
              <div className="glass-card p-8 rounded-2xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-1 glass-card p-6 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10">
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <div className="w-24 h-16 bg-primary/20 rounded-lg flex items-center justify-center text-xs font-medium">Phase 1</div>
                        <div className="w-24 h-16 bg-primary/30 rounded-lg flex items-center justify-center text-xs font-medium">Phase 2</div>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-32 h-12 bg-secondary/40 rounded-lg flex items-center justify-center text-xs">Step 1.1</div>
                        <div className="w-32 h-12 bg-secondary/40 rounded-lg flex items-center justify-center text-xs">Step 1.2</div>
                      </div>
                      <p className="text-xs text-center text-muted-foreground">Drag & drop nodes dengan mudah</p>
                    </div>
                  </div>
                  <div className="order-1 md:order-2">
                    <h2 className="text-3xl font-bold mb-4">🎨 Visual Canvas</h2>
                    <p className="text-muted-foreground mb-6">
                      Canvas interaktif ala Figma untuk visualisasi roadmap thesis-mu
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-primary text-sm">✓</span>
                        </div>
                        <div>
                          <h3 className="font-semibold">Drag & Drop Interface</h3>
                          <p className="text-sm text-muted-foreground">Figma-like experience untuk arrange nodes</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-primary text-sm">✓</span>
                        </div>
                        <div>
                          <h3 className="font-semibold">Auto-Connect Nodes</h3>
                          <p className="text-sm text-muted-foreground">Phase → Step → Substep otomatis ter-connect</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                          <span className="text-primary text-sm">✓</span>
                        </div>
                        <div>
                          <h3 className="font-semibold">Zoom & Pan</h3>
                          <p className="text-sm text-muted-foreground">Navigate large roadmaps dengan minimap</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                      <p className="text-sm">
                        <strong>Built with:</strong> React Flow - Professional node editor
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Smart Generation Tab */}
            <TabsContent value="generation" className="space-y-8">
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-4 text-center">⚡ Smart Generation</h2>
                <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
                  Generate roadmap lengkap dalam hitungan detik dengan AI
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="glass-card p-6 rounded-xl text-center">
                    <div className="text-4xl mb-4">⚡</div>
                    <h3 className="font-semibold mb-2">Generate in &lt;30s</h3>
                    <p className="text-sm text-muted-foreground">From input to complete roadmap dalam sekejap</p>
                  </div>
                  <div className="glass-card p-6 rounded-xl text-center">
                    <div className="text-4xl mb-4">📚</div>
                    <h3 className="font-semibold mb-2">Academic Standards</h3>
                    <p className="text-sm text-muted-foreground">Sesuai standar akademik Indonesia</p>
                  </div>
                  <div className="glass-card p-6 rounded-xl text-center">
                    <div className="text-4xl mb-4">🎓</div>
                    <h3 className="font-semibold mb-2">Jurusan-Specific</h3>
                    <p className="text-sm text-muted-foreground">Disesuaikan dengan jurusan kamu</p>
                  </div>
                </div>
                <div className="mt-8 p-6 glass-card rounded-xl">
                  <h3 className="font-semibold mb-4">Supported Features:</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Realistic timeline estimation</li>
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Auto-dependencies detection</li>
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Detailed descriptions</li>
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Priority assignment</li>
                    </ul>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Hierarchical structure (3 levels)</li>
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Resource recommendations</li>
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Milestone tracking</li>
                      <li className="flex items-center gap-2"><span className="text-primary">✓</span> Custom refinements</li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Export & Share Tab */}
            <TabsContent value="export" className="space-y-8">
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-4 text-center">📥 Export & Share</h2>
                <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
                  Export roadmap ke berbagai format untuk documentation dan collaboration
                </p>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="glass-card p-6 rounded-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">{ }</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Export as JSON</h3>
                        <p className="text-sm text-muted-foreground">Machine-readable format</p>
                      </div>
                    </div>
                    <p className="text-sm">Perfect untuk backup, migration, atau integration dengan tools lain</p>
                  </div>
                  <div className="glass-card p-6 rounded-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">📄</span>
                      </div>
                      <div>
                        <h3 className="font-semibold">Export as Markdown</h3>
                        <p className="text-sm text-muted-foreground">Human-readable format</p>
                      </div>
                    </div>
                    <p className="text-sm">Langsung bisa dibaca, di-share ke dosen, atau masuk ke Notion/Obsidian</p>
                  </div>
                </div>
                <div className="p-6 glass-card rounded-xl">
                  <h3 className="font-semibold mb-4">Future Integrations:</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <div className="text-2xl mb-2">📁</div>
                      <p className="text-sm font-medium">Google Drive</p>
                    </div>
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <div className="text-2xl mb-2">📝</div>
                      <p className="text-sm font-medium">Notion</p>
                    </div>
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <div className="text-2xl mb-2">🔮</div>
                      <p className="text-sm font-medium">Obsidian</p>
                    </div>
                    <div className="text-center p-3 bg-background/50 rounded-lg">
                      <div className="text-2xl mb-2">📊</div>
                      <p className="text-sm font-medium">Trello</p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Progress Tracking Tab */}
            <TabsContent value="tracking" className="space-y-8">
              <div className="glass-card p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-4 text-center">✅ Progress Tracking</h2>
                <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
                  Track kemajuan thesis-mu secara real-time dengan visual yang jelas
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="glass-card p-6 rounded-xl">
                      <h3 className="font-semibold mb-3">Checkbox Substeps</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <input type="checkbox" checked className="rounded" readOnly />
                          <span className="line-through text-muted-foreground">Literature Review</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" checked className="rounded" readOnly />
                          <span className="line-through text-muted-foreground">Define Methodology</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" readOnly />
                          <span>Collect Data</span>
                        </div>
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-xl">
                      <h3 className="font-semibold mb-3">Progress Bars</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Phase 1: Planning</span>
                            <span className="text-primary">100%</span>
                          </div>
                          <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-primary-dark w-full"></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Phase 2: Research</span>
                            <span className="text-primary">60%</span>
                          </div>
                          <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-primary-dark w-3/5"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="glass-card p-6 rounded-xl">
                      <h3 className="font-semibold mb-3">Cascade Logic</h3>
                      <p className="text-sm text-muted-foreground mb-4">Subtask done → parent auto-update!</p>
                      <div className="space-y-2 text-sm">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <div className="flex items-center justify-between">
                            <span className="font-medium">Chapter 1</span>
                            <span className="text-primary">✓ Completed</span>
                          </div>
                        </div>
                        <div className="pl-4 space-y-1">
                          <div className="p-2 bg-background/50 rounded">✓ 1.1 Introduction</div>
                          <div className="p-2 bg-background/50 rounded">✓ 1.2 Background</div>
                          <div className="p-2 bg-background/50 rounded">✓ 1.3 Objectives</div>
                        </div>
                      </div>
                    </div>
                    <div className="glass-card p-6 rounded-xl">
                      <h3 className="font-semibold mb-3">Status Updates</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
                          <span>Pending</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                          <span>In Progress</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                          <span>Completed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Features;
