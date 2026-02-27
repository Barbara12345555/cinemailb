/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';

function FilmCard({ film }: { film: any; key?: any }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (film.video && videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="group relative cursor-pointer overflow-hidden rounded-[32px]" onClick={handlePlay}>
      <div className="relative aspect-video w-full overflow-hidden bg-[#121212]">
        {!isPlaying && (
          <>
            {film.img?.endsWith('.mp4') ? (
              <video className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 z-10" src={`${film.img}#t=0.1`} muted playsInline preload="metadata" />
            ) : (
              <img alt={film.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 z-10" src={film.img} />
            )}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center z-20">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                <span className="material-symbols-outlined text-white group-hover:text-black text-3xl transition-colors duration-500">play_arrow</span>
              </div>
            </div>
          </>
        )}
        {film.video && (
          <video 
            ref={videoRef}
            className={`w-full h-full object-cover ${isPlaying ? 'opacity-100 relative z-30' : 'opacity-0 absolute inset-0 -z-10'}`}
            controls={isPlaying}
            src={film.video}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          />
        )}
        <div className={`absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent ${isPlaying ? 'hidden' : 'block z-30'}`}>
          <h3 className="text-white font-sans font-medium text-2xl lg:text-3xl">{film.title}</h3>
          <p className="text-primary text-xs uppercase tracking-widest mt-2 font-mono">{film.type}</p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).AOS) {
      (window as any).AOS.init({
        duration: 1200,
        once: true,
        offset: 100
      });
    }
  }, []);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen bg-background-dark text-gray-100 font-sans antialiased selection:bg-primary selection:text-black">
      <nav className="fixed w-full z-50 top-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#0D0D0D]/80 backdrop-blur-xl border border-white/10 rounded-full px-8 h-16 flex justify-between items-center">
            <div className="flex items-center">
              <span className="font-display font-bold text-2xl tracking-tighter flex items-center gap-2 text-white">
                <span className="w-4 h-4 bg-primary rounded-full inline-block"></span>
                Cinemai LAB
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a className="text-gray-400 hover:text-white text-xs font-medium uppercase tracking-widest transition-colors" href="#showreel">Showreel</a>
              <a className="text-gray-400 hover:text-white text-xs font-medium uppercase tracking-widest transition-colors" href="#filmes">Filmes</a>
              <a className="text-gray-400 hover:text-white text-xs font-medium uppercase tracking-widest transition-colors" href="#websites">Websites</a>
              <a className="text-gray-400 hover:text-white text-xs font-medium uppercase tracking-widest transition-colors" href="#saas">SaaS & Automação</a>
            </div>
            <div className="flex items-center">
              <div className="flex items-center border border-white/10 bg-black/40 h-10 px-1 overflow-hidden rounded-md">
                <button className="px-3 h-full text-[10px] font-bold text-primary hover:bg-white/5 transition-colors">PT</button>
                <div className="w-px h-3 bg-white/10"></div>
                <button className="px-3 h-full text-[10px] font-bold text-gray-500 hover:text-white hover:bg-white/5 transition-colors">EN</button>
                <div className="w-px h-3 bg-white/10"></div>
                <button className="px-3 h-full text-[10px] font-bold text-gray-500 hover:text-white hover:bg-white/5 transition-colors">ES</button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <header className="relative pt-48 pb-20 lg:pt-64 lg:pb-32 overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
          src="https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/background(1).mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D]/80 via-[#0D0D0D]/50 to-[#0D0D0D] pointer-events-none"></div>
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="font-aspekta font-medium text-6xl md:text-8xl tracking-tight mb-8 text-white leading-[1.05]" data-aos="fade-up">
            Soluções Digitais <br /> de <span className="text-primary">Última Geração.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto mb-12" data-aos="fade-up" data-aos-delay="100">
            Usamos IA para tirar suas ideias do papel em poucos dias.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6" data-aos="fade-up" data-aos-delay="200">
            <button className="pill-btn bg-primary text-black hover:scale-105 active:scale-95">TIRAR MEU PROJETO DO PAPEL</button>
            <button className="pill-btn border border-white/40 text-white hover:bg-white/10 active:scale-95">AGENDAR UMA CONVERSA</button>
          </div>
        </div>
      </header>

      <section className="bg-[#0D0D0D] py-24 overflow-hidden" id="showreel">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" data-aos="fade-right">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.5em] mb-4 block">Showreel</span>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-white">Veja em Ação</h2>
          </div>
          <div className="relative group w-full aspect-video bg-[#121212] overflow-hidden video-glow cursor-pointer rounded-[32px]" onClick={handlePlay} data-aos="fade-left" data-aos-delay="200">
            {!isPlaying && (
              <>
                <img alt="Showreel Thumbnail" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 z-10" src="https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/capa%20cinemai%20lab.jpg" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all duration-500 z-20">
                  <div className="relative flex items-center justify-center">
                    <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-black shadow-[0_0_40px_rgba(191,245,73,0.5)] transform transition-transform group-hover:scale-110">
                      <span className="material-symbols-outlined text-5xl fill-1">play_arrow</span>
                    </div>
                  </div>
                </div>
              </>
            )}
            <video 
              ref={videoRef}
              className={`w-full h-full object-cover ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
              controls={isPlaying}
              src="https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/SHOW%20REEL%202026(3).mp4"
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            />
            <div className={`absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] ${isPlaying ? 'hidden' : 'block z-30'}`}></div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#0D0D0D]" id="filmes">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.5em] mb-4 block">AI FILMS</span>
            <h2 className="font-aspekta text-4xl md:text-5xl font-medium text-white mb-6">Narrativas visuais de alto impacto.</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">
              Filmes institucionais, manifestos e peças para campanhas criadas com o estado da arte em IA generativa de vídeo.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              { title: "Ginka Fruits", type: "Publicidade", img: "https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/GINKA%20VALENDO.mp4", video: "https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/GINKA%20VALENDO.mp4" },
              { title: "Outubro Rosa", type: "Campanha Social", img: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/capa%20outubro%20Rosa.png", video: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/VO3%20_%20Outubro%20Rosa%20.mp4" },
              { title: "Marketing Politico", type: "Filme Institucional", img: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/capa%20video%20politico.png", video: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/MK%20POLITICO.mp4" },
              { title: "O Diretor do Futuro", type: "Conceito Digital", img: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/capa%20Diretor%20do%20Fut.png", video: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/Vinheta%20Dir.%20Futuro(%20PQ.mp4" },
              { title: "The Last Lighthouse", type: "AI FILM", img: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/capa%20do%20the%20last%20lighthouse.jpg", video: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/THE%20LAST%20LIGHTHOUSE%20(1).mp4" },
              { title: "The Masterpiece", type: "ANIMACAO", img: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/THE%20MASTERPIECE%20PQ.mp4", video: "https://ciuiwsuunbkahvdlcarq.supabase.co/storage/v1/object/public/arquivo%20site%20Barbara/THE%20MASTERPIECE%20PQ.mp4" },
            ].map((film, i) => (
              <div key={i} data-aos="fade-up" data-aos-delay={i * 100}>
                <FilmCard film={film} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#0D0D0D]" id="websites">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24" data-aos="fade-up">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.5em] mb-4 block">Interface & Experience</span>
            <h2 className="font-aspekta text-4xl md:text-5xl font-medium text-white mb-6">Websites & Landing Pages</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">
              Presença digital sólida. Design estratégico e interfaces de alta performance construídas para converter.
            </p>
          </div>
          <div className="space-y-40">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-24">
              <div className="order-1" data-aos="fade-right">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-primary/10 rounded-[32px] blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
                  <div className="relative bg-[#121212] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
                    <img alt="Quantum Analytics Mockup" className="w-full aspect-video object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/hf_20260224_223751_5e93595d-0da9-4880-ba54-c1651f8e803c.jpeg" />
                  </div>
                </div>
              </div>
              <div className="order-2 flex flex-col items-center md:items-start text-center md:text-left" data-aos="fade-left">
                <div className="max-w-md">
                  <h3 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6 uppercase tracking-tight">GINKA FRUITS</h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">Painéis de dados complexos simplificados em interfaces intuitivas e minimalistas.</p>
                  <a className="inline-flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-[0.2em] hover:gap-4 transition-all" href="#">
                    EXPLORAR PROJETO <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-24">
              <div className="order-2 md:order-1 flex flex-col items-center md:items-end text-center md:text-right" data-aos="fade-right">
                <div className="max-w-md">
                  <h3 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6 uppercase tracking-tight">Horizon Architecture</h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">Portfólio imersivo para escritórios de arquitetura de luxo, focado em visual e performance.</p>
                  <a className="inline-flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-[0.2em] hover:gap-4 transition-all" href="#">
                    EXPLORAR PROJETO <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>
              <div className="order-1 md:order-2" data-aos="fade-left">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-primary/10 rounded-[32px] blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
                  <div className="relative bg-[#121212] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
                    <img alt="Horizon Architecture Mockup" className="w-full aspect-video object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCy3V6VfSw098VaHWbIPwe-KpRJ6VhmrjTdvW0Y2kGPsB631DzvIUauzqik3nS1o0Vm2l7bE0YGKKy33U7gmEBre8xOR2P4cosqCKDc8BiKiBgn0eEKWIb_pY2pgokaHZLBRt_P_vtgxKDbGjoioUWRpG8Hn2K5UYoa7f88wa4BeKjzX9K1RzAgIpk9Mv7vaDxNw35SE3r9AVpPmXYdnytjg1kHtPvzqUzgSWKx49s_WjGeDfBcbQh8_RH9ci1m3luzWmWT2ApI0onL" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-24">
              <div className="order-1" data-aos="fade-right">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-primary/10 rounded-[32px] blur-2xl group-hover:bg-primary/20 transition-all duration-500"></div>
                  <div className="relative bg-[#121212] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">
                    <img alt="Zenith Real Estate Mockup" className="w-full aspect-video object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8K9eBgM86m6KoJA5-yG_gZv55du-lNK_CDSD3nBvAsWuRp-Y-wnZijVVparsamKbGhaCUzvXtJ4Ko0s0Z76LtOcquFtz9HASo7YA8LLBq53ETP3neWiPNSSraQBjAzV0csjed2G6-L_AJzs1ulVv_7A2u0mcOBbni75gISeb55XihRJkvf0Q3mc1ZMMWM4VLVMn0o8SLmZtfVuVlVPfa_rA9BhGhS9_XVeR0gAbZJIFKmVIsSmYxtR4T9owLOz058bbryM_X79w0R" />
                  </div>
                </div>
              </div>
              <div className="order-2 flex flex-col items-center md:items-start text-center md:text-left" data-aos="fade-left">
                <div className="max-w-md">
                  <h3 className="text-3xl lg:text-4xl font-display font-bold text-white mb-6 uppercase tracking-tight">ZENITH REAL ESTATE</h3>
                  <p className="text-gray-400 text-lg leading-relaxed mb-8">Plataforma imobiliária de luxo com navegação imersiva e foco em conversão de leads qualificados.</p>
                  <a className="inline-flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-[0.2em] hover:gap-4 transition-all" href="#">
                    EXPLORAR PROJETO <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#0D0D0D]" id="saas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-4xl mx-auto" data-aos="fade-up">
            <span className="text-primary font-mono text-xs uppercase tracking-[0.5em] mb-4 block">Product & Automation</span>
            <h2 className="font-aspekta text-4xl md:text-6xl font-bold text-white mb-6">Ferramentas que escalam.</h2>
            <p className="text-gray-400 text-lg font-sans mb-8">
              Softwares sob medida e automações inteligentes para otimizar fluxos de trabalho de creators e negócios digitais.
            </p>
          </div>
          
          <div className="relative w-full overflow-hidden mb-16" data-aos="fade-up">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10 pointer-events-none"></div>
            
            <div className="carousel-track gap-6">
              {[
                {
                  icon: "bolt",
                  title: "MVP Ágil",
                  desc: "Desenvolvimento rápido de produtos mínimos viáveis para validação imediata de mercado.",
                  status: "BUILD STATUS: READY"
                },
                {
                  icon: "api",
                  title: "Integração de APIs",
                  desc: "Conectamos seu ecossistema digital para que os dados fluam sem fricção entre plataformas.",
                  status: "PROTOCOL: REST / GRAPHQL"
                },
                {
                  icon: "psychology_alt",
                  title: "Workflows de IA",
                  desc: "Automação de processos criativos e operacionais utilizando modelos avançados de linguagem.",
                  status: "ENGINE: CUSTOM LLM"
                },
                // Duplicate for infinite scroll
                {
                  icon: "bolt",
                  title: "MVP Ágil",
                  desc: "Desenvolvimento rápido de produtos mínimos viáveis para validação imediata de mercado.",
                  status: "BUILD STATUS: READY"
                },
                {
                  icon: "api",
                  title: "Integração de APIs",
                  desc: "Conectamos seu ecossistema digital para que os dados fluam sem fricção entre plataformas.",
                  status: "PROTOCOL: REST / GRAPHQL"
                },
                {
                  icon: "psychology_alt",
                  title: "Workflows de IA",
                  desc: "Automação de processos criativos e operacionais utilizando modelos avançados de linguagem.",
                  status: "ENGINE: CUSTOM LLM"
                }
              ].map((item, i) => (
                <div key={i} className="bg-[#111111] border border-white/5 rounded-[32px] p-10 flex flex-col justify-between w-[380px] shrink-0 hover:border-white/10 transition-colors">
                  <div>
                    <div className="w-14 h-14 bg-[#1A1A1A] rounded-2xl flex items-center justify-center mb-8 border border-primary/20">
                      <span className="material-symbols-outlined text-2xl text-white">{item.icon}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-tight">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="mt-12">
                    <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">{item.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full bg-[#121212]/50 border border-white/5 rounded-[32px] p-8 md:p-16 relative overflow-hidden group" data-aos="fade-up">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <h3 className="text-3xl md:text-5xl font-aspekta font-bold text-white mb-6">Creator Analytics Dashboard</h3>
                <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                  Uma plataforma completa para análise de métricas multiplataforma, gerada com IA para fornecer insights em tempo real sobre engajamento e conversão.
                </p>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3 text-primary">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                    <span className="text-gray-300">Integração com 5+ redes sociais</span>
                  </li>
                  <li className="flex items-center gap-3 text-primary">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                    <span className="text-gray-300">Relatórios automatizados via IA</span>
                  </li>
                  <li className="flex items-center gap-3 text-primary">
                    <span className="material-symbols-outlined text-xl">check_circle</span>
                    <span className="text-gray-300">Dashboard customizável</span>
                  </li>
                </ul>
                <button className="px-8 py-4 rounded-full border border-primary/50 text-white font-bold text-sm uppercase tracking-widest hover:bg-primary hover:text-black transition-all">
                  Estudo de caso completo
                </button>
              </div>
              <div className="relative">
                <div className="bg-[#0D0D0D] border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-32 h-4 bg-white/5 rounded-full"></div>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-white/10"></div>
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="h-24 bg-white/5 rounded-xl border border-white/5"></div>
                    <div className="h-24 bg-white/5 rounded-xl border border-white/5"></div>
                  </div>
                  <div className="h-48 flex items-end justify-between gap-2 px-4 pb-4">
                    <div className="w-full bg-primary/20 h-[40%] rounded-t-lg"></div>
                    <div className="w-full bg-primary/40 h-[60%] rounded-t-lg"></div>
                    <div className="w-full bg-primary/30 h-[50%] rounded-t-lg"></div>
                    <div className="w-full bg-primary/60 h-[80%] rounded-t-lg"></div>
                    <div className="w-full bg-primary/50 h-[70%] rounded-t-lg"></div>
                    <div className="w-full bg-primary h-[100%] rounded-t-lg"></div>
                    <div className="w-full bg-primary/40 h-[65%] rounded-t-lg"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-[#1A1A1A] border border-primary/20 rounded-xl p-4 flex items-center gap-4 shadow-2xl">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-xl">bolt</span>
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg">+145%</div>
                      <div className="text-gray-500 text-[10px] uppercase tracking-widest">Crescimento</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#0D0D0D]" id="equipe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20" data-aos="fade-up">
            <h2 className="font-aspekta text-4xl md:text-5xl font-medium text-white mb-6">Nossa Equipe</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto font-sans">
              Conheça quem transforma tecnologia em experiências digitais.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glow-card p-10 rounded-[40px] text-center flex flex-col items-center" data-aos="fade-up" data-aos-delay="100">
              <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 mb-8 flex items-center justify-center overflow-hidden">
                <img src="https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/barbara%203.png" alt="Bárbara Mucciollo" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Bárbara Mucciollo</h3>
              <p className="text-primary text-xs font-mono uppercase tracking-widest mb-6">Founder & Product Creator</p>
              <div className="relative">
                <span className="absolute -top-4 -left-2 text-primary/30 text-4xl font-serif">“</span>
                <p className="text-gray-400 text-sm leading-relaxed italic px-4">
                  Une visão de cinema, produto digital e IA para desenhar experiências de criação simples, potentes e possíveis no dia a dia de marcas e creators.
                </p>
                <span className="absolute -bottom-6 -right-2 text-primary/30 text-4xl font-serif">”</span>
              </div>
            </div>
            <div className="glow-card p-10 rounded-[40px] text-center flex flex-col items-center" data-aos="fade-up" data-aos-delay="200">
              <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 mb-8 flex items-center justify-center overflow-hidden">
                <img src="https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/Captura%20de%20Tela%202026-02-27%20a%CC%80s%2011.22.23.png" alt="Diogo" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Diogo</h3>
              <p className="text-primary text-xs font-mono uppercase tracking-widest mb-6">Product Manager</p>
              <div className="relative">
                <span className="absolute -top-4 -left-2 text-primary/30 text-4xl font-serif">“</span>
                <p className="text-gray-400 text-sm leading-relaxed italic px-4">
                  Traduz a visão em roadmap, prioriza o que gera mais valor primeiro e garante que produto, tecnologia e negócio caminhem na mesma direção.
                </p>
                <span className="absolute -bottom-6 -right-2 text-primary/30 text-4xl font-serif">”</span>
              </div>
            </div>
            <div className="glow-card p-10 rounded-[40px] text-center flex flex-col items-center" data-aos="fade-up" data-aos-delay="300">
              <div className="w-32 h-32 rounded-full bg-white/5 border border-white/10 mb-8 flex items-center justify-center overflow-hidden">
                <img src="https://raw.githubusercontent.com/Barbara12345555/imagens_cinemailab/main/hf_20260226_201519_e27c7fc1-7380-44d1-97cb-b02f66be9b5e.jpeg" alt="Karina Fiorotto" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-white mb-1">Karina Fiorotto</h3>
              <p className="text-primary text-xs font-mono uppercase tracking-widest mb-6">Vendas & Parcerias</p>
              <div className="relative">
                <span className="absolute -top-4 -left-2 text-primary/30 text-4xl font-serif">“</span>
                <p className="text-gray-400 text-sm leading-relaxed italic px-4">
                  Abre portas para o Cinemai Lab, conversa com clientes e parceiros e transforma feedback real do mercado em novas oportunidades e melhorias de produto.
                </p>
                <span className="absolute -bottom-6 -right-2 text-primary/30 text-4xl font-serif">”</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-4" id="contact">
        <div className="max-w-5xl mx-auto bg-primary rounded-[3rem] py-20 px-8 text-center shadow-[0_30px_60px_-15px_rgba(191,245,73,0.3)]" data-aos="zoom-in">
          <h2 className="font-aspekta text-4xl md:text-6xl font-bold text-black mb-10 leading-tight">
            Pronto para construir o futuro <br /> do seu projeto?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-black text-white pill-btn hover:scale-105 active:scale-95 shadow-xl">Inicie agora</button>
            <button className="bg-transparent border-2 border-black/20 text-black pill-btn hover:bg-black hover:text-white active:scale-95">Falar com consultor</button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0D0D0D] pt-24 pb-12 border-t border-white/5 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 mb-20">
            <div className="flex flex-col gap-6" data-aos="fade-up" data-aos-delay="100">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 bg-primary rounded-full inline-block"></span>
                <span className="font-display font-bold text-2xl tracking-tighter text-white">Cinemai LAB</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Filmes, sites e automações criados com Inteligência Artificial.
              </p>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white bg-white/5 border border-white/10 px-3 py-1 rounded-full">Agência</span>
              </div>
            </div>
            <div className="flex flex-col gap-6" data-aos="fade-up" data-aos-delay="200">
              <h4 className="text-white font-display font-bold uppercase tracking-widest text-xs">Serviços</h4>
              <ul className="flex flex-col gap-4">
                <li><a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#filmes">Produção de Vídeo</a></li>
                <li><a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#saas">Consultoria IA</a></li>
              </ul>
            </div>
            <div className="flex flex-col gap-6" data-aos="fade-up" data-aos-delay="300">
              <h4 className="text-white font-display font-bold uppercase tracking-widest text-xs">Conecte-se</h4>
              <ul className="flex flex-col gap-4">
                <li><a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">Instagram</a></li>
                <li><a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#">LinkedIn</a></li>
                <li><a className="text-gray-400 hover:text-primary text-sm transition-colors" href="#contact">Contato</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-xs">
              © 2026 CinemaiLab. Todos os direitos reservados.
            </p>
            <div className="flex gap-8">
              <a className="text-gray-500 hover:text-white text-xs transition-colors" href="#">Termos de Uso</a>
              <a className="text-gray-500 hover:text-white text-xs transition-colors" href="#">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
