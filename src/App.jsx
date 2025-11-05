import { useState, useEffect, useRef } from 'react';
import './App.css';
import { 
  Code, Menu, X, ArrowRight, Play, Star, Lock, ChevronDown, 
  Zap, RefreshCw, TrendingUp, Award, Users, Briefcase, Target, 
  Repeat, Shield, Globe, Layers, Server, CheckCircle, Clock, 
  MessageCircle, ArrowUp, Plus, Minus, Instagram, Linkedin, 
  Youtube, Twitter
} from 'lucide-react';

const DevForge = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [stats, setStats] = useState({ students: 0, employment: 0, months: 0, salary: 0 });
  const [countdown1, setCountdown1] = useState('72:00:00');
  const [countdown2, setCountdown2] = useState('48:00:00');
  const statsRef = useRef(null);
  const [statsAnimated, setStatsAnimated] = useState(false);
  const heroContentRef = useRef(null);
  const parallaxBgRef = useRef(null);

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.pageYOffset > 300);
      
      const navbar = document.getElementById('navbar');
      if (navbar) {
        if (window.scrollY > 50) {
          navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        } else {
          navbar.style.boxShadow = 'none';
        }
      }

      // Parallax background
      if (parallaxBgRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        parallaxBgRef.current.style.transform = `translate3d(0px, ${rate}px, 0px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero content animation on mount
  useEffect(() => {
    if (heroContentRef.current) {
      const elements = heroContentRef.current.children;
      Array.from(elements).forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        setTimeout(() => {
          el.style.transition = 'all 1s ease-out';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, index * 200);
      });
    }
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          
          // Animate children if they exist
          const children = entry.target.querySelectorAll('.stat-item, .journey-card, .transformation-card, .testimonial-card, .module-item, .faq-item');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.style.opacity = '1';
              child.style.transform = 'translateY(0)';
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      observer.observe(section);
      
      // Set initial state for animated elements
      const animatedElements = section.querySelectorAll('.stat-item, .journey-card, .transformation-card, .testimonial-card, .module-item, .faq-item');
      animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
      });
    });

    return () => observer.disconnect();
  }, []);

  // Card hover animations
  useEffect(() => {
    const cards = document.querySelectorAll('.card-hover');
    
    cards.forEach(card => {
      const handleMouseEnter = () => {
        card.style.transition = 'transform 0.3s ease-out';
        card.style.transform = 'translateY(-10px)';
      };
      
      const handleMouseLeave = () => {
        card.style.transform = 'translateY(0)';
      };
      
      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);
      
      return () => {
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    });
  }, []);

  // Floating elements animation
  useEffect(() => {
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((el, index) => {
      el.style.animation = `float 3s ease-in-out infinite`;
      el.style.animationDelay = `${index * 1}s`;
    });

    // Add keyframes if not exists
    if (!document.querySelector('#float-keyframes')) {
      const style = document.createElement('style');
      style.id = 'float-keyframes';
      style.innerHTML = `
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // Blobs animation
  useEffect(() => {
    const blobs = document.querySelectorAll('.blob');
    blobs.forEach((blob, index) => {
      blob.style.animation = `blob-scale 5s ease-in-out infinite`;
      blob.style.animationDelay = `${index * 2}s`;
    });

    // Add keyframes if not exists
    if (!document.querySelector('#blob-keyframes')) {
      const style = document.createElement('style');
      style.id = 'blob-keyframes';
      style.innerHTML = `
        @keyframes blob-scale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  // Stats animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          setStatsAnimated(true);
          animateStats();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [statsAnimated]);

  const animateStats = () => {
    const targets = { students: 2000, employment: 95, months: 6, salary: 8000 };
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setStats({
        students: Math.floor(targets.students * progress),
        employment: Math.floor(targets.employment * progress),
        months: Math.floor(targets.months * progress),
        salary: Math.floor(targets.salary * progress)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setStats(targets);
      }
    }, stepTime);
  };

  // Countdown timers
  useEffect(() => {
    const updateCountdown = (hours, setCountdown) => {
      const endTime = new Date().getTime() + hours * 60 * 60 * 1000;
      
      const interval = setInterval(() => {
        const now = new Date().getTime();
        const distance = endTime - now;

        if (distance < 0) {
          clearInterval(interval);
          setCountdown('Encerrado');
          return;
        }

        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        setCountdown(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
      }, 1000);

      return interval;
    };

    const timer1 = updateCountdown(72, setCountdown1);
    const timer2 = updateCountdown(48, setCountdown2);

    return () => {
      clearInterval(timer1);
      clearInterval(timer2);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "Preciso ter conhecimento prévio em programação?",
      answer: "Não! O curso foi desenhado especificamente para iniciantes absolutos. Começamos desde os conceitos mais básicos de lógica de programação e evoluimos gradualmente até tópicos avançados. Tudo é explicado de forma clara e didática."
    },
    {
      question: "Quanto tempo preciso dedicar por semana?",
      answer: "Recomendamos dedicar entre 8-10 horas por semana para acompanhar o ritmo ideal. Isso inclui aulas, projetos e mentoria. Mas você tem flexibilidade para estudar no seu próprio ritmo, pois o acesso é vitalício."
    },
    {
      question: "Como funcionam as mentorias individuais?",
      answer: "Você terá sessões semanais de 30 minutos 1:1 com um instrutor especializado. Nessas sessões, tiramos dúvidas, revisamos seus projetos, damos feedback personalizado e ajustamos seu plano de estudos conforme necessário."
    },
    {
      question: "Qual é a taxa de empregabilidade?",
      answer: "95% dos nossos alunos conseguem emprego na área em até 6 meses após concluir o curso. O portfólio construído durante o curso e nossa rede de empresas parceiras fazem toda a diferença."
    },
    {
      question: "O certificado é reconhecido pelo mercado?",
      answer: "Sim! Nosso certificado é reconhecido por grandes empresas do mercado tech. Mais importante que o certificado, porém, é o portfólio com 7 projetos reais que você constrói, que é o que realmente impressiona os recrutadores."
    },
    {
      question: "E se eu não gostar do curso?",
      answer: "Oferecemos garantia incondicional de 14 dias. Se por qualquer motivo você achar que o curso não é para você, basta nos enviar um e-mail que devolvemos 100% do seu dinheiro, sem perguntas ou burocracia."
    }
  ];

  return (
    <div>
      <div ref={parallaxBgRef} className="parallax-bg"></div>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>

      {/* Navigation */}
      <nav id="navbar" className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="nav-brand">
              <div className="brand-logo">
                <Code />
              </div>
              <span className="brand-text">DevForge</span>
            </div>

            <div className="nav-links">
              <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Início</a>
              <a href="#journey" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('journey'); }}>Jornada</a>
              <a href="#modules" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('modules'); }}>Módulos</a>
              <a href="#transformations" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('transformations'); }}>Transformações</a>
              <a href="#pricing" className="nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Investimento</a>
            </div>

            <div className="nav-actions">
              <button id="mobile-menu-btn" className="mobile-menu-btn" onClick={() => setMobileMenuOpen(true)}>
                <Menu />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div 
        id="mobile-menu" 
        className={`mobile-menu ${mobileMenuOpen ? 'show' : ''}`}
        onClick={(e) => {
          if (e.target.id === 'mobile-menu') {
            setMobileMenuOpen(false);
          }
        }}
      >
        <div className="mobile-menu-content">
          <div className="mobile-menu-header">
            <span className="brand-text">DevForge</span>
            <button id="close-menu" onClick={() => setMobileMenuOpen(false)}>
              <X />
            </button>
          </div>
          <div className="mobile-menu-links">
            <a href="#home" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Início</a>
            <a href="#journey" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('journey'); }}>Jornada</a>
            <a href="#modules" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('modules'); }}>Módulos</a>
            <a href="#transformations" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('transformations'); }}>Transformações</a>
            <a href="#pricing" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}>Investimento</a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content" ref={heroContentRef}>
              <div className="status-badge">
                <span className="status-dot"></span>
                <span className="status-text">Turma Aberta • Limitada a 30 vagas</span>
              </div>

              <h1 className="section-title">
                Transforme <span className="gradient-text">Ideias em código</span>
              </h1>

              <p className="hero-description">
                Domine a arte do desenvolvimento web em 6 meses com uma metodologia imersiva que já formou
                <span className="highlight"> +2.000 desenvolvedores</span> no mercado.
              </p>

              <div className="hero-actions">
                <button className="btn-gradient btn-primary">
                  Iniciar Jornada
                  <ArrowRight />
                </button>
                <button className="btn-secondary">
                  <Play />
                  Assistir Aula Experimental
                </button>
              </div>

              <div className="hero-social">
                <div className="avatar-group">
                  <img src="https://i.pravatar.cc/200?img=10" className="avatar" alt="Aluno" />
                  <img src="https://i.pravatar.cc/200?img=11" className="avatar" alt="Aluno" />
                  <img src="https://i.pravatar.cc/200?img=12" className="avatar" alt="Aluno" />
                  <img src="https://i.pravatar.cc/200?img=13" className="avatar" alt="Aluno" />
                </div>
                <div className="ratings">
                  <div className="stars">
                    {[1,2,3,4,5].map(i => <Star key={i} className="star" fill="currentColor" />)}
                    <span className="rating-text">4.9/5</span>
                  </div>
                  <p className="rating-subtext">+2.000 alunos satisfeitos</p>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="progress-card">
                <div className="progress-header">
                  <span className="progress-label">Seu Progresso</span>
                  <span className="progress-value">0%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>

                <div className="progress-items">
                  <div className="progress-item">
                    <div className="item-icon">
                      <Lock />
                    </div>
                    <div className="item-content">
                      <h4>Fundamentos</h4>
                      <p>Inicie sua jornada</p>
                    </div>
                  </div>
                  <div className="progress-item">
                    <div className="item-icon">
                      <Lock />
                    </div>
                    <div className="item-content">
                      <h4>Frontend</h4>
                      <p>Crie interfaces incríveis</p>
                    </div>
                  </div>
                  <div className="progress-item">
                    <div className="item-icon">
                      <Lock />
                    </div>
                    <div className="item-content">
                      <h4>Backend</h4>
                      <p>Construa APIs robustas</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="floating-element el-1"></div>
              <div className="floating-element el-2"></div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <ChevronDown />
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{stats.students.toLocaleString('pt-BR')}</div>
              <p className="stat-label">Alunos Formados</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.employment}</div>
              <p className="stat-label">% Empregabilidade</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.months}</div>
              <p className="stat-label">Meses de Formação</p>
            </div>
            <div className="stat-item">
              <div className="stat-number">R$ {stats.salary.toLocaleString('pt-BR')}</div>
              <p className="stat-label">Salário Médio Inicial</p>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section id="journey" className="journey-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">SUA JORNADA</span>
            <h2 className="section-title">
              Para quem é esta <span className="gradient-text">transformação</span>?
            </h2>
            <p className="section-description">
              Não importa seu ponto de partida. O que importa é onde você quer chegar.
            </p>
          </div>

          <div className="journey-grid">
            <div className="journey-card card-hover">
              <div className="card-icon icon-blue">
                <Zap />
              </div>
              <h3 className="card-title">Iniciante Absoluto</h3>
              <p className="card-description">
                Nunca programou antes? Perfeito! Vamos do zero ao seu primeiro projeto profissional com uma metodologia que realmente funciona.
              </p>
              <ul className="card-list">
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Lógica de programação do zero</span>
                </li>
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Apoio individual semanal</span>
                </li>
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Projetos guiados passo a passo</span>
                </li>
              </ul>
            </div>

            <div className="journey-card card-hover">
              <div className="card-icon icon-purple">
                <RefreshCw />
              </div>
              <h3 className="card-title">Mudança de Carreira</h3>
              <p className="card-description">
                Sentindo que estagnou? O mercado tech oferece salários 3x maiores e trabalho remoto. Vamos te preparar para essa transição.
              </p>
              <ul className="card-list">
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Reconstrução de portfólio</span>
                </li>
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Preparação para entrevistas</span>
                </li>
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Network com empresas parceiras</span>
                </li>
              </ul>
            </div>

            <div className="journey-card card-hover">
              <div className="card-icon icon-green">
                <TrendingUp />
              </div>
              <h3 className="card-title">Aceleração Profissional</h3>
              <p className="card-description">
                Já tem alguma experiência mas quer se tornar referência? Vamos elevar seu nível com arquiteturas avançadas e best practices.
              </p>
              <ul className="card-list">
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Padrões de arquitetura</span>
                </li>
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Performance e otimização</span>
                </li>
                <li className="card-list-item">
                  <CheckCircle />
                  <span>Liderança técnica</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transformations Section */}
      <section id="transformations" className="transformations-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">TRANSFORMAÇÕES</span>
            <h2 className="section-title">
              O que você vai <span className="gradient-text">conquistar</span>
            </h2>
            <p className="section-description">
              Mais que um curso, uma transformação completa que vai redefinir sua carreira
            </p>
          </div>

          <div className="transformations-grid">
            <div className="transformation-card card-hover">
              <div className="card-bg bg-indigo"></div>
              <div className="card-content">
                <div className="transformation-icon">
                  <Award />
                </div>
                <h3 className="transformation-title">Certificado Reconhecido</h3>
                <p className="transformation-description">
                  Validação oficial de suas competências com selo de excelência reconhecido pelo mercado.
                </p>
              </div>
            </div>

            <div className="transformation-card card-hover">
              <div className="card-bg bg-green"></div>
              <div className="card-content">
                <div className="transformation-icon">
                  <Users />
                </div>
                <h3 className="transformation-title">Mentoria Individual</h3>
                <p className="transformation-description">
                  Sessões semanais 1:1 com especialistas para acelerar seu aprendizado.
                </p>
              </div>
            </div>

            <div className="transformation-card card-hover">
              <div className="card-bg bg-purple"></div>
              <div className="card-content">
                <div className="transformation-icon">
                  <Briefcase />
                </div>
                <h3 className="transformation-title">Portfólio Impressionante</h3>
                <p className="transformation-description">
                  7 projetos reais que vão fazer recrutadores te ligarem antes mesmo da entrevista.
                </p>
              </div>
            </div>

            <div className="transformation-card card-hover">
              <div className="card-bg bg-yellow"></div>
              <div className="card-content">
                <div className="transformation-icon">
                  <Target />
                </div>
                <h3 className="transformation-title">Preparação para Entrevistas</h3>
                <p className="transformation-description">
                  Simulações reais, feedback detalhado e técnicas para dominar qualquer processo seletivo.
                </p>
              </div>
            </div>

            <div className="transformation-card card-hover">
              <div className="card-bg bg-red"></div>
              <div className="card-content">
                <div className="transformation-icon">
                  <Repeat />
                </div>
                <h3 className="transformation-title">Acesso Vitalício</h3>
                <p className="transformation-description">
                  Todas as atualizações futuras e comunidade exclusiva para networking contínuo.
                </p>
              </div>
            </div>

            <div className="transformation-card card-hover">
              <div className="card-bg bg-cyan"></div>
              <div className="card-content">
                <div className="transformation-icon">
                  <Shield />
                </div>
                <h3 className="transformation-title">Garantia Blindada</h3>
                <p className="transformation-description">
                  14 dias para testar sem risco. Se não amar, devolvemos 100% do seu investimento.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="modules-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">CURRÍCULO</span>
            <h2 className="section-title">
              Sua <span className="gradient-text">jornada de 6 meses</span>
            </h2>
            <p className="section-description">
              Uma trilha de aprendizado completa que te levará do zero ao profissional
            </p>
          </div>

          <div className="modules-container">
            <div className="timeline">
              <div className="timeline-line"></div>

              <div className="module-item">
                <div className="module-content">
                  <div className="module-card card-hover">
                    <div className="module-header">
                      <span className="module-badge badge-blue">MÓDULO 01</span>
                      <span className="module-duration">Semana 1-4</span>
                    </div>
                    <h3 className="module-title">Fundamentos Essenciais</h3>
                    <p className="module-description">
                      Construa uma base sólida com lógica de programação, algoritmos e os primeiros conceitos que vão sustentar toda sua carreira.
                    </p>
                    <div className="module-tags">
                      <span className="module-tag">Lógica</span>
                      <span className="module-tag">Algoritmos</span>
                      <span className="module-tag">JavaScript</span>
                      <span className="module-tag">Git</span>
                    </div>
                  </div>
                </div>
                <div className="module-marker">
                  <div className="marker-icon icon-blue">
                    <Code />
                  </div>
                </div>
                <div className="module-spacer"></div>
              </div>

              <div className="module-item">
                <div className="module-spacer"></div>
                <div className="module-marker">
                  <div className="marker-icon icon-green">
                    <Globe />
                  </div>
                </div>
                <div className="module-content">
                  <div className="module-card card-hover">
                    <div className="module-header">
                      <span className="module-badge badge-green">MÓDULO 02</span>
                      <span className="module-duration">Semana 5-8</span>
                    </div>
                    <h3 className="module-title">Frontend Master</h3>
                    <p className="module-description">
                      Crie interfaces incríveis e responsivas. Domine HTML5, CSS3, JavaScript moderno e as melhores práticas do mercado.
                    </p>
                    <div className="module-tags">
                      <span className="module-tag">HTML5</span>
                      <span className="module-tag">CSS3</span>
                      <span className="module-tag">Tailwind</span>
                      <span className="module-tag">Responsive</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="module-item">
                <div className="module-content">
                  <div className="module-card card-hover">
                    <div className="module-header">
                      <span className="module-badge badge-purple">MÓDULO 03</span>
                      <span className="module-duration">Semana 9-12</span>
                    </div>
                    <h3 className="module-title">JavaScript Avançado</h3>
                    <p className="module-description">
                      Aprofunde-se em ES6+, assincronismo, manipulação de DOM e padrões avançados que diferenciam profissionais.
                    </p>
                    <div className="module-tags">
                      <span className="module-tag">ES6+</span>
                      <span className="module-tag">Async/Await</span>
                      <span className="module-tag">APIs</span>
                      <span className="module-tag">DOM</span>
                    </div>
                  </div>
                </div>
                <div className="module-marker">
                  <div className="marker-icon icon-purple">
                    <Zap />
                  </div>
                </div>
                <div className="module-spacer"></div>
              </div>

              <div className="module-item">
                <div className="module-spacer"></div>
                <div className="module-marker">
                  <div className="marker-icon icon-yellow">
                    <Layers />
                  </div>
                </div>
                <div className="module-content">
                  <div className="module-card card-hover">
                    <div className="module-header">
                      <span className="module-badge badge-yellow">MÓDULO 04</span>
                      <span className="module-duration">Semana 13-16</span>
                    </div>
                    <h3 className="module-title">React & Frameworks</h3>
                    <p className="module-description">
                      Construa aplicações modernas e escaláveis com React, hooks, estado global e ecossistema completo.
                    </p>
                    <div className="module-tags">
                      <span className="module-tag">React</span>
                      <span className="module-tag">Hooks</span>
                      <span className="module-tag">Redux</span>
                      <span className="module-tag">Next.js</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="module-item">
                <div className="module-content">
                  <div className="module-card card-hover">
                    <div className="module-header">
                      <span className="module-badge badge-red">MÓDULO 05</span>
                      <span className="module-duration">Semana 17-20</span>
                    </div>
                    <h3 className="module-title">Backend & APIs</h3>
                    <p className="module-description">
                      Desenvolva APIs robustas com Node.js, Express, bancos de dados e aprenda a pensar como um backend.
                    </p>
                    <div className="module-tags">
                      <span className="module-tag">Node.js</span>
                      <span className="module-tag">Express</span>
                      <span className="module-tag">MongoDB</span>
                      <span className="module-tag">SQL</span>
                    </div>
                  </div>
                </div>
                <div className="module-marker">
                  <div className="marker-icon icon-red">
                    <Server />
                  </div>
                </div>
                <div className="module-spacer"></div>
              </div>

              <div className="module-item">
                <div className="module-spacer"></div>
                <div className="module-marker">
                  <div className="marker-icon icon-indigo">
                    <Briefcase />
                  </div>
                </div>
                <div className="module-content">
                  <div className="module-card card-hover">
                    <div className="module-header">
                      <span className="module-badge badge-indigo">MÓDULO 06</span>
                      <span className="module-duration">Semana 21-24</span>
                    </div>
                    <h3 className="module-title">Carreira & Deploy</h3>
                    <p className="module-description">
                      Prepare-se para o mercado: portfólio, LinkedIn, entrevistas e deploy de aplicações em produção.
                    </p>
                    <div className="module-tags">
                      <span className="module-tag">DevOps</span>
                      <span className="module-tag">AWS</span>
                      <span className="module-tag">Portfolio</span>
                      <span className="module-tag">Career</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">HISTÓRIAS DE SUCESSO</span>
            <h2 className="section-title">
              Vidas <span className="gradient-text">transformadas</span>
            </h2>
            <p className="section-description">
              Conheça pessoas reais que mudaram de vida através do código
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card card-hover">
              <div className="testimonial-content">
                <div className="testimonial-header">
                  <img
                    src="https://i.pravatar.cc/200?img=14"
                    alt="Mariana Santos"
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-info">
                    <h4 className="testimonial-name">Mariana Santos</h4>
                    <p className="testimonial-role">Ex-Vendedora → Frontend Developer</p>
                    <div className="testimonial-salary">
                      <span className="salary-increase">+280% salário</span>
                    </div>
                  </div>
                </div>
                <div className="testimonial-rating">
                  {[1,2,3,4,5].map(i => <Star key={i} className="star" fill="currentColor" />)}
                </div>
                <p className="testimonial-text">
                  Em 5 meses passei de vendedora com salário mínimo para desenvolvedora com R$8.000. A metodologia do curso é incrível, me dando confiança e habilidades reais.
                </p>
                <div className="testimonial-details">
                  <p className="testimonial-detail">• Contratada em 3 meses após o curso</p>
                  <p className="testimonial-detail">• Trabalho 100% remoto</p>
                  <p className="testimonial-detail">• Empresa: TechStartup</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card card-hover">
              <div className="testimonial-content">
                <div className="testimonial-header">
                  <img
                    src="https://i.pravatar.cc/200?img=15"
                    alt="Pedro Lima"
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-info">
                    <h4 className="testimonial-name">Pedro Lima</h4>
                    <p className="testimonial-role">Ex-Motorista → Full Stack Developer</p>
                    <div className="testimonial-salary">
                      <span className="salary-increase">+350% salário</span>
                    </div>
                  </div>
                </div>
                <div className="testimonial-rating">
                  {[1,2,3,4,5].map(i => <Star key={i} className="star" fill="currentColor" />)}
                </div>
                <p className="testimonial-text">
                  Com 42 anos e sem experiência prévia, hoje sou Full Stack em uma multinacional. O curso me deu não só conhecimento, mas uma nova perspectiva de vida.
                </p>
                <div className="testimonial-details">
                  <p className="testimonial-detail">• Promoção em 6 meses</p>
                  <p className="testimonial-detail">• Líder de equipe atualmente</p>
                  <p className="testimonial-detail">• Empresa: GlobalTech</p>
                </div>
              </div>
            </div>

            <div className="testimonial-card card-hover">
              <div className="testimonial-content">
                <div className="testimonial-header">
                  <img
                    src="https://i.pravatar.cc/200?img=16"
                    alt="Julia Costa"
                    className="testimonial-avatar"
                  />
                  <div className="testimonial-info">
                    <h4 className="testimonial-name">Júlia Costa</h4>
                    <p className="testimonial-role">Estudante → UX/UI Developer</p>
                    <div className="testimonial-salary">
                      <span className="salary-increase">Primeiro emprego: R$7.500</span>
                    </div>
                  </div>
                </div>
                <div className="testimonial-rating">
                  {[1,2,3,4,5].map(i => <Star key={i} className="star" fill="currentColor" />)}
                </div>
                <p className="testimonial-text">
                  Os projetos do curso foram meu portfólio. Fui contratada ainda no último módulo! Hoje desenvolvo produtos usados por milhões de pessoas.
                </p>
                <div className="testimonial-details">
                  <p className="testimonial-detail">• Contratada antes de formar</p>
                  <p className="testimonial-detail">• Trabalha com C++</p>
                  <p className="testimonial-detail">• Empresa: DesignHub</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructor Section */}
      <section className="instructor-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">SEU MENTOR</span>
            <h2 className="section-title">
              Quem vai <span className="gradient-text">guiar sua transformação</span>
            </h2>
          </div>

          <div className="instructor-container">
            <div className="instructor-card">
              <div className="instructor-image">
                <img
                  src="https://i.pravatar.cc/640?img=56"
                  alt="Ricardo Mendes"
                />
              </div>
              <div className="instructor-info">
                <h3 className="instructor-name">Ricardo Mendes</h3>
                <p className="instructor-title">Senior Software Engineer & Educator</p>

                <p className="instructor-description">
                  Com mais de 12 anos de experiência no mercado tech, passei por empresas como <strong>Google</strong>, <strong>Spotify</strong> e <strong>Nubank</strong>, onde liderei equipes e desenvolvi produtos usados por milhões de pessoas.
                </p>

                <p className="instructor-description">
                  Minha missão é desmistificar a programação e mostrar que qualquer pessoa, independentemente da formação, pode se tornar um desenvolvedor excepcional. Já ajudei mais de 2.000 alunos a realizar essa transformação.
                </p>

                <div className="instructor-stats">
                  <div className="instructor-stat">
                    <div className="stat-icon">
                      <Award />
                    </div>
                    <div className="stat-info">
                      <p className="stat-label">Experiência</p>
                      <p className="stat-value">12+ anos</p>
                    </div>
                  </div>
                  <div className="instructor-stat">
                    <div className="stat-icon">
                      <Users />
                    </div>
                    <div className="stat-info">
                      <p className="stat-label">Alunos</p>
                      <p className="stat-value">2.000+</p>
                    </div>
                  </div>
                  <div className="instructor-stat">
                    <div className="stat-icon">
                      <Briefcase />
                    </div>
                    <div className="stat-info">
                      <p className="stat-label">Empresas</p>
                      <p className="stat-value">FAANG</p>
                    </div>
                  </div>
                  <div className="instructor-stat">
                    <div className="stat-icon">
                      <Star />
                    </div>
                    <div className="stat-info">
                      <p className="stat-label">Avaliação</p>
                      <p className="stat-value">4.9/5</p>
                    </div>
                  </div>
                </div>

                <div className="instructor-skills">
                  <span className="skill-tag">JavaScript</span>
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">Node.js</span>
                  <span className="skill-tag">Python</span>
                  <span className="skill-tag">Cloud Architecture</span>
                  <span className="skill-tag">Machine Learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">INVESTIMENTO</span>
            <h2 className="section-title">
              Invista na sua <span className="gradient-text">transformação</span>
            </h2>
            <p className="section-description">
              Um investimento que se paga com seu primeiro salário. O retorno é para toda a vida.
            </p>
          </div>

          <div className="pricing-container">
            <div className="pricing-card">
              <div className="pricing-header">
                <span className="pricing-badge">OFERTA LIMITADA • ÚLTIMAS VAGAS</span>
              </div>

              <div className="pricing-content">
                <h3 className="pricing-title">DevForge Complete</h3>
                <p className="pricing-subtitle">
                  Acesso completo a toda plataforma por 6 meses
                </p>

                <div className="pricing-price">
                  <div className="price-main">
                    <span className="price-amount">R$ 1.997</span>
                    <span className="price-old">R$ 3.997</span>
                  </div>
                  <span className="price-discount">50% DE DESCONTO</span>
                </div>

                <div className="pricing-details">
                  <div className="price-option">
                    <p className="option-label">ou 12x de</p>
                    <p className="option-value">R$ 166</p>
                  </div>
                  <div className="price-option">
                    <p className="option-label">Economia de</p>
                    <p className="option-value">R$ 2.000</p>
                  </div>
                </div>
              </div>

              <div className="pricing-features">
                <h4 className="features-title">Tudo incluído na sua assinatura:</h4>
                <div className="features-grid">
                  <div className="feature-item">
                    <CheckCircle />
                    <span>6 Módulos completos (24 semanas)</span>
                  </div>
                  <div className="feature-item">
                    <CheckCircle />
                    <span>Mentoria individual semanal</span>
                  </div>
                  <div className="feature-item">
                    <CheckCircle />
                    <span>7 projetos reais para portfólio</span>
                  </div>
                  <div className="feature-item">
                    <CheckCircle />
                    <span>Preparação para entrevistas</span>
                  </div>
                  <div className="feature-item">
                    <CheckCircle />
                    <span>Acesso vitalício à comunidade</span>
                  </div>
                  <div className="feature-item">
                    <CheckCircle />
                    <span>Certificado de conclusão</span>
                  </div>
                </div>
              </div>

              <div className="pricing-cta">
                <div className="guarantee-banner">
                  <Shield />
                  <h4>Garantia Blindada 14 Dias</h4>
                  <p>Teste sem risco. Se não amar o curso, devolvemos 100% do seu dinheiro.</p>
                </div>

                <button className="btn-pricing">
                  Garantir Minha Vaga Agora
                  <ArrowRight />
                </button>

                <div className="countdown-timer">
                  <Clock />
                  <span>Oferta termina em <span className="countdown">{countdown1}</span></span>
                </div>
              </div>
            </div>

            <div className="pricing-security">
              <Lock />
              <p>Pagamento 100% seguro via Stripe • Parcelamento disponível</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">DÚVIDAS</span>
            <h2 className="section-title">
              Perguntas <span className="gradient-text">frequentes</span>
            </h2>
            <p className="section-description">
              Tudo que você precisa saber antes de iniciar sua transformação
            </p>
          </div>

          <div className="faq-container">
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div key={index} className={`faq-item ${activeFAQ === index ? 'active' : ''}`}>
                  <button className="faq-question" onClick={() => toggleFAQ(index)}>
                    <span>{faq.question}</span>
                    {activeFAQ === index ? <Minus /> : <Plus />}
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <h2 className="cta-title">
            Sua carreira tech <span className="cta-highlight">começa agora</span>
          </h2>
          <p className="cta-description">
            O mercado nunca esteve tão aquecido. Milhares de vagas abertas, salários atrativos e a possibilidade de trabalhar de qualquer lugar do mundo.
          </p>

          <div className="cta-banner">
            <div className="cta-stats">
              <div className="cta-stat">
                <p className="stat-numberf">30</p>
                <p className="stat-label">Vagas disponíveis</p>
              </div>
              <div className="cta-stat">
                <p className="stat-numberf countdown">{countdown2}</p>
                <p className="stat-label">Tempo restante</p>
              </div>
              <div className="cta-stat">
                <p className="stat-numberf">R$ 2.000</p>
                <p className="stat-label">Economia total</p>
              </div>
            </div>

            <button className="btn-cta">
              Sim, quero transformar minha carreira!
              <ArrowRight />
            </button>
          </div>

          <p className="cta-security">
            <Shield />
            Compra 100% segura • Garantia de 14 dias • Suporte especializado
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="brand-info">
                <div className="brand-logo">
                  <Code />
                </div>
                <span className="brand-text">DevForge</span>
              </div>
              <p className="brand-description">
                Transformando vidas através do código desde 2018. Já são +2.000 histórias de sucesso.
              </p>
              <div className="social-links">
                <a href="#" className="social-link">
                  <Instagram />
                </a>
                <a href="#" className="social-link">
                  <Linkedin />
                </a>
                <a href="#" className="social-link">
                  <Youtube />
                </a>
                <a href="#" className="social-link">
                  <Twitter />
                </a>
              </div>
            </div>

            <div className="footer-links">
              <div className="link-group">
                <h4 className="link-title">Cursos</h4>
                <ul className="link-list">
                  <li><a href="#" className="footer-link">Desenvolvimento Web</a></li>
                  <li><a href="#" className="footer-link">Mobile Development</a></li>
                  <li><a href="#" className="footer-link">Data Science</a></li>
                  <li><a href="#" className="footer-link">UI/UX Design</a></li>
                </ul>
              </div>

              <div className="link-group">
                <h4 className="link-title">Empresa</h4>
                <ul className="link-list">
                  <li><a href="#" className="footer-link">Sobre nós</a></li>
                  <li><a href="#" className="footer-link">Carreiras</a></li>
                  <li><a href="#" className="footer-link">Blog</a></li>
                  <li><a href="#" className="footer-link">Contato</a></li>
                </ul>
              </div>

              <div className="link-group">
                <h4 className="link-title">Suporte</h4>
                <ul className="link-list">
                  <li><a href="#" className="footer-link">Central de Ajuda</a></li>
                  <li><a href="#" className="footer-link">Termos de Uso</a></li>
                  <li><a href="#" className="footer-link">Privacidade</a></li>
                  <li><a href="#" className="footer-link">FAQ</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright">
              © 2024 DevForge. Todos os direitos reservados.
            </p>
            <p className="footer-credit">Feito por WOLF</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/5511999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-button"
      >
        <MessageCircle />
        <span className="whatsapp-tooltip">Fale com um especialista</span>
      </a>

      {/* Back to Top Button */}
      <button
        id="backToTop"
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={scrollToTop}
      >
        <ArrowUp />
      </button>
    </div>
  );
};

export default DevForge;