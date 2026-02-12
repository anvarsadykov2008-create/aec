
import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Users, 
  Clock, 
  Shirt, 
  MessageSquare, 
  Sparkles, 
  ArrowRight,
  GraduationCap,
  Info,
  X,
  Zap,
  Target,
  Medal,
  Phone,
  LayoutGrid,
  Brain,
  Lightbulb,
  BookOpen,
  Puzzle,
  Compass,
  Atom,
  ChevronRight,
  Star
} from 'lucide-react';
import { Language, translations } from './types';
import { askGemini } from './geminiService';

const BackgroundElements = () => (
  <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
    <div className="absolute inset-0 grid-pattern"></div>
    
    <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-purple-400/20 blur-[120px] rounded-full animate-float"></div>
    <div className="absolute bottom-[5%] right-[-10%] w-[50vw] h-[50vw] bg-indigo-400/20 blur-[150px] rounded-full animate-float-delayed"></div>
    <div className="absolute top-[30%] right-[10%] w-[30vw] h-[30vw] bg-fuchsia-400/10 blur-[100px] rounded-full animate-float-slow"></div>
    
    <div className="absolute top-[15%] left-[8%] text-purple-400 opacity-20 animate-float">
      <Brain size={64} strokeWidth={1} />
    </div>
    <div className="absolute top-[45%] left-[12%] text-indigo-400 opacity-15 animate-float-delayed">
      <BookOpen size={48} strokeWidth={1} />
    </div>
    <div className="absolute bottom-[25%] left-[5%] text-purple-300 opacity-25 animate-float-slow">
      <Lightbulb size={56} strokeWidth={1} />
    </div>
    
    <div className="absolute top-[10%] right-[5%] text-fuchsia-400 opacity-15 animate-float-slow">
      <Puzzle size={72} strokeWidth={1} />
    </div>
    <div className="absolute top-[55%] right-[8%] text-indigo-300 opacity-20 animate-float">
      <Atom size={52} strokeWidth={1} />
    </div>
    <div className="absolute bottom-[15%] right-[12%] text-purple-400 opacity-15 animate-float-delayed">
      <Compass size={60} strokeWidth={1} />
    </div>

    <div className="absolute top-[25%] left-[30%] text-purple-900/5 font-mono text-8xl font-black select-none">Σ</div>
    <div className="absolute bottom-[20%] right-[30%] text-indigo-900/5 font-mono text-9xl font-black select-none">π</div>
    <div className="absolute top-[60%] left-[20%] text-purple-900/5 font-mono text-7xl font-black select-none">∫</div>
    <div className="absolute top-[15%] right-[25%] text-indigo-900/5 font-mono text-6xl font-black select-none">{'{ }'}</div>
  </div>
);

const Nav: React.FC<{ lang: Language; setLang: (l: Language) => void }> = ({ lang, setLang }) => (
  <nav className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-purple-100/50 px-6 py-4 flex justify-between items-center transition-all">
    <div className="flex items-center gap-3">
      <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-purple-200">
        <Trophy className="text-white w-5 h-5" />
      </div>
      <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-purple-900 to-indigo-900 bg-clip-text text-transparent uppercase">IQ AEC</span>
    </div>
    <div className="flex gap-1.5 bg-purple-50 p-1 rounded-2xl">
      <button 
        onClick={() => setLang('kz')}
        className={`px-4 py-1.5 rounded-xl text-sm font-bold transition-all duration-300 ${lang === 'kz' ? 'bg-white text-purple-700 shadow-sm' : 'text-purple-400 hover:text-purple-600'}`}
      >
        KZ
      </button>
      <button 
        onClick={() => setLang('ru')}
        className={`px-4 py-1.5 rounded-xl text-sm font-bold transition-all duration-300 ${lang === 'ru' ? 'bg-white text-purple-700 shadow-sm' : 'text-purple-400 hover:text-purple-600'}`}
      >
        RU
      </button>
    </div>
  </nav>
);

const DetailCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="glass-card p-8 rounded-[2.5rem] border border-white hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-200/40 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-150 transition-transform duration-700">
       {icon}
    </div>
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:from-purple-600 group-hover:to-indigo-600 transition-colors duration-500">
      <div className="group-hover:text-white transition-colors duration-500 text-purple-600">
        {icon}
      </div>
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
  </div>
);

const JourneyStep: React.FC<{ icon: React.ReactNode; title: string; desc: string; index: number }> = ({ icon, title, desc, index }) => (
  <div className="flex items-center gap-6 p-6 rounded-3xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group">
    <div className="relative shrink-0">
        <div className="bg-purple-500/10 text-purple-300 p-4 rounded-2xl group-hover:bg-purple-500 group-hover:text-white transition-all shadow-xl shadow-purple-950/20">
            {icon}
        </div>
        <div className="absolute -top-2 -right-2 bg-indigo-500 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-indigo-900">
            {index}
        </div>
    </div>
    <div>
      <h4 className="text-xl font-bold text-white mb-1 group-hover:text-purple-200 transition-colors">{title}</h4>
      <p className="text-purple-100/60 text-sm font-medium leading-snug">{desc}</p>
    </div>
  </div>
);

const FeatureSection = ({ lang, t }: { lang: Language, t: any }) => (
  <section className="max-w-7xl mx-auto px-6 py-24">
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{t.features.title}</h2>
      <div className="h-1.5 w-24 bg-purple-600 mx-auto rounded-full"></div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { icon: <Brain />, title: t.features.logic, desc: t.features.logicDesc },
        { icon: <Zap />, title: t.features.speed, desc: t.features.speedDesc },
        { icon: <Users />, title: t.features.team, desc: t.features.teamDesc }
      ].map((f, i) => (
        <div key={i} className="bg-white/50 backdrop-blur-md p-10 rounded-[3rem] border border-white hover:border-purple-200 transition-all hover:shadow-xl">
          <div className="text-purple-600 mb-6 bg-purple-100 w-16 h-16 rounded-3xl flex items-center justify-center">
            {f.icon}
          </div>
          <h4 className="text-2xl font-bold mb-4">{f.title}</h4>
          <p className="text-slate-600 leading-relaxed font-medium">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

const Marquee = ({ words }: { words: string[] }) => (
  <div className="bg-purple-600 py-6 overflow-hidden border-y border-purple-400/30">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="text-white text-5xl font-black px-12 opacity-50 flex items-center gap-4">
          {w} <Star className="fill-white" size={24} />
        </span>
      ))}
    </div>
  </div>
);

const StatsSection = ({ t }: { t: any }) => (
  <section className="bg-white/40 backdrop-blur-md py-16 border-y border-white">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
      <div>
        <div className="text-5xl font-black text-purple-600 mb-2">03</div>
        <div className="text-slate-900 font-bold uppercase tracking-widest text-sm">{t.stats.stages}</div>
      </div>
      <div className="border-y md:border-y-0 md:border-x border-purple-100 py-8 md:py-0">
        <div className="text-5xl font-black text-purple-600 mb-2">100%</div>
        <div className="text-slate-900 font-bold uppercase tracking-widest text-sm">{t.stats.participants}</div>
      </div>
      <div>
        <div className="text-5xl font-black text-purple-600 mb-2">∞</div>
        <div className="text-slate-900 font-bold uppercase tracking-widest text-sm">{t.stats.prizes}</div>
      </div>
    </div>
  </section>
);

export default function App() {
  const [lang, setLang] = useState<Language>('kz');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const t = translations[lang];

  const handleAiAsk = async () => {
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    setAiResponse('');
    const result = await askGemini(aiPrompt, lang);
    setAiResponse(result || '');
    setIsAiLoading(false);
  };

  useEffect(() => {
    if (isModalOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isModalOpen]);

  return (
    <div className="min-h-screen flex flex-col font-jakarta mesh-gradient">
      <BackgroundElements />
      <Nav lang={lang} setLang={setLang} />

      {/* Hero Section */}
      <header className="relative pt-32 pb-40 px-6 text-center">
        <div className="max-w-5xl mx-auto relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.03] scale-[4]">
            <Brain size={250} />
          </div>

          <div className="inline-flex items-center gap-3 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full mb-10 border border-purple-200/50 shadow-md">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
            </span>
            <span className="text-purple-700 font-black text-sm uppercase tracking-[0.2em]">{t.hero.subtitle}</span>
          </div>
          
          <h1 className="text-8xl md:text-[11rem] font-black text-slate-900 mb-8 tracking-tighter leading-[0.85] drop-shadow-xl">
            {t.hero.title}
          </h1>
          
          <p className="text-2xl md:text-3xl font-bold text-slate-600 mb-14 max-w-3xl mx-auto leading-relaxed">
            {t.hero.target}
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
            <div className="flex items-center gap-4 bg-white px-8 py-4 rounded-[2rem] shadow-xl border border-purple-50 group hover:border-purple-200 transition-all">
              <Clock className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform" />
              <span className="font-black text-slate-900 text-lg">{t.hero.date}</span>
            </div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="group relative inline-flex items-center gap-3 bg-purple-600 text-white px-12 py-5 rounded-[2rem] font-black text-xl hover:bg-slate-900 transition-all duration-500 shadow-2xl shadow-purple-400/40 active:scale-95 border-2 border-transparent"
            >
              {t.hero.cta}
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      <Marquee words={t.marquee} />
      
      <StatsSection t={t} />

      <FeatureSection lang={lang} t={t} />

      {/* Rules Section Cards */}
      <section id="rules" className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 scroll-mt-24 relative z-10">
        <DetailCard 
          icon={<Users size={28} />} 
          title={t.details.teamSize} 
          desc={t.details.teamSizeDesc} 
        />
        <DetailCard 
          icon={<Info size={28} />} 
          title={t.details.notification} 
          desc={t.details.notificationDesc} 
        />
        <DetailCard 
          icon={<Shirt size={28} />} 
          title={t.details.uniform} 
          desc={t.details.uniformDesc} 
        />
        <DetailCard 
          icon={<Phone size={28} />} 
          title={t.details.contact} 
          desc={t.details.contactDesc} 
        />
      </section>

      {/* AI Assistant Section */}
      <section className="mt-20 px-6 mb-32 relative z-10">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 rounded-[4rem] p-1.5 shadow-2xl overflow-hidden group">
          <div className="bg-indigo-950/40 rounded-[3.9rem] p-10 md:p-20 relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.1),transparent)] pointer-events-none"></div>

            <div className="max-w-3xl mx-auto relative z-10">
              <div className="flex flex-col items-center text-center mb-16">
                <div className="bg-purple-500/20 p-6 rounded-[2rem] mb-8 ring-2 ring-purple-500/30">
                  <Sparkles className="w-12 h-12 text-purple-400" />
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">{t.aiAssistant.title}</h2>
                <p className="text-purple-200/60 font-bold text-lg">{lang === 'kz' ? 'Интеллектуалды көмекшімен сөйлесуді бастаңыз' : 'Начните общение с интеллектуальным помощником'}</p>
              </div>
              
              <div className="flex flex-col gap-6 relative">
                <div className="flex flex-col md:flex-row gap-4">
                  <input 
                    type="text" 
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAiAsk()}
                    placeholder={t.aiAssistant.placeholder}
                    className="flex-1 bg-white/5 border border-white/10 rounded-[2rem] px-10 py-6 focus:ring-2 focus:ring-purple-500 focus:bg-white/10 outline-none text-white placeholder:text-purple-300/30 transition-all font-bold text-lg"
                  />
                  <button 
                    onClick={handleAiAsk}
                    disabled={isAiLoading}
                    className="bg-purple-600 text-white hover:bg-white hover:text-purple-900 transition-all duration-500 px-12 py-6 rounded-[2rem] font-black whitespace-nowrap disabled:opacity-50 shadow-xl shadow-purple-900/40"
                  >
                    {isAiLoading ? <div className="w-6 h-6 border-4 border-white border-t-transparent animate-spin rounded-full"></div> : t.aiAssistant.button}
                  </button>
                </div>
                
                <div className="bg-white/5 rounded-[2.5rem] p-10 border border-white/10 min-h-[180px] flex items-center justify-center text-center">
                  <p className="text-purple-50/90 leading-relaxed italic font-bold text-xl whitespace-pre-wrap max-w-2xl">
                    {aiResponse || t.aiAssistant.suggestion}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-32 text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-12 tracking-tighter leading-none italic uppercase">
          {lang === 'kz' ? 'Дайынсыз ба?' : 'Вы готовы?'}
        </h2>
        <div className="inline-flex items-center gap-4 bg-gradient-to-br from-purple-600 to-indigo-700 text-white px-14 py-7 rounded-[3rem] font-black text-3xl shadow-[0_20px_60px_-15px_rgba(124,58,237,0.5)] hover:scale-105 transition-all duration-500 cursor-default ring-8 ring-purple-100">
           <Trophy className="w-10 h-10" />
           <span>IQ AEC 2025</span>
        </div>
      </section>

      {/* Modern Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div 
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-500"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative w-full max-w-6xl bg-gradient-to-br from-indigo-950 to-slate-950 rounded-[4rem] shadow-[0_0_120px_rgba(124,58,237,0.4)] overflow-hidden border border-white/10 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-500">
            <div className="p-10 md:p-14 flex justify-between items-start border-b border-white/5">
              <div className="flex flex-col gap-3">
                <div className="bg-yellow-400 text-yellow-950 px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase w-fit">ROADMAP</div>
                <h2 className="text-5xl md:text-6xl font-black text-white tracking-tight leading-none">{t.modal.title}</h2>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-4 bg-white/5 hover:bg-red-500/20 hover:text-red-400 rounded-[1.5rem] text-white transition-all border border-white/10"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="p-10 md:p-14 overflow-y-auto custom-scrollbar flex-1">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">
                <div className="lg:col-span-3 space-y-6">
                  <JourneyStep 
                    index={1} 
                    icon={<Target size={28} />} 
                    title={t.modal.stage1.title} 
                    desc={t.modal.stage1.desc} 
                  />
                  <JourneyStep 
                    index={2} 
                    icon={<Zap size={28} />} 
                    title={t.modal.stage2.title} 
                    desc={t.modal.stage2.desc} 
                  />
                  <JourneyStep 
                    index={3} 
                    icon={<Medal size={28} />} 
                    title={t.modal.stage3.title} 
                    desc={t.modal.stage3.desc} 
                  />
                </div>
                
                <div className="lg:col-span-2">
                    <div className="sticky top-0 bg-white/5 rounded-[3rem] p-12 border border-white/10 flex flex-col items-center text-center justify-center overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/10 to-transparent pointer-events-none"></div>
                        <div className="relative z-10">
                            <div className="bg-yellow-400/20 p-10 rounded-full mb-10 ring-[12px] ring-yellow-400/5 group-hover:scale-110 transition-transform duration-700">
                                <Trophy className="w-24 h-24 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" />
                            </div>
                            <h4 className="text-4xl font-black text-white mb-4">{t.modal.prize.title}</h4>
                            <p className="text-purple-100/60 mb-12 font-bold text-lg leading-relaxed">{t.modal.prize.desc}</p>
                            <div className="p-8 bg-indigo-500/10 rounded-[2.5rem] border border-indigo-500/20 text-indigo-200 text-lg font-bold italic leading-relaxed">
                                "{t.modal.tips}"
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
            
            <div className="p-10 text-center border-t border-white/5 flex justify-center">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="group flex items-center gap-3 bg-white text-slate-950 px-14 py-5 rounded-[2rem] font-black text-xl hover:bg-purple-500 hover:text-white transition-all hover:scale-105 active:scale-95"
              >
                {t.modal.close}
                <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-auto py-24 px-6 bg-white/90 backdrop-blur-md border-t border-slate-100 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-3">
                  <div className="bg-slate-950 p-2.5 rounded-xl">
                      <Trophy className="text-white w-5 h-5" />
                  </div>
                  <span className="font-black text-2xl text-slate-950 uppercase tracking-tighter">IQ AEC 2025</span>
              </div>
              <p className="text-slate-400 font-bold text-sm max-w-xs text-center md:text-left">
                {lang === 'kz' ? 'Интеллекттің шыңына бірге жетейік.' : 'Достигнем вершин интеллекта вместе.'}
              </p>
            </div>
            <p className="text-slate-500 font-black text-lg">{t.footer}</p>
            <div className="flex gap-4">
                <div className="w-14 h-14 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-purple-600 hover:text-white transition-all cursor-pointer shadow-sm">
                    <LayoutGrid size={24} />
                </div>
                <div className="w-14 h-14 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-purple-600 hover:text-white transition-all cursor-pointer shadow-sm">
                    <Star size={24} />
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}
