/**
 * script.js — Agrosustentável
 * Funcionalidades:
 *  1. Navegação mobile (hamburguer)
 *  2. Scroll ativo no menu
 *  3. Animações de entrada via Intersection Observer
 *  4. Animação de estatísticas (contagem)
 *  5. Quiz completo (10 perguntas, pontuação, navegação, resultado)
 *  6. Formulário de contato com validação
 */

'use strict';

/* ============================================================
   1. NAVEGAÇÃO MOBILE
   ============================================================ */
(function initNav() {
  const toggle = document.getElementById('navToggle');
  const nav    = document.getElementById('mainNav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav--open');
    toggle.setAttribute('aria-expanded', String(isOpen));

    // Impede scroll do body quando menu está aberto
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fecha ao clicar num link
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav--open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Fecha ao pressionar Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
      nav.classList.remove('nav--open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }
  });
})();

/* ============================================================
   2. LINK ATIVO NO MENU (scroll spy)
   ============================================================ */
(function initScrollSpy() {
  const links    = document.querySelectorAll('.nav__link');
  const sections = document.querySelectorAll('section[id]');

  if (!sections.length || !links.length) return;

  function updateActive() {
    let currentId = '';

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120) currentId = section.id;
    });

    links.forEach(link => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('nav__link--active', href === currentId);
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();

/* ============================================================
   3. ANIMAÇÕES DE ENTRADA (Intersection Observer)
   ============================================================ */
(function initReveal() {
  // Adiciona classe 'reveal' nos elementos elegíveis
  const targets = [
    '.card',
    '.tecnica-card',
    '.stat-item',
    '.section__header',
    '.hero__content',
    '.hero__illustration',
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
    });
  });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // aciona só uma vez
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ============================================================
   4. ANIMAÇÃO DE ESTATÍSTICAS (contagem numérica)
   ============================================================ */
(function initStats() {
  const statNums = document.querySelectorAll('.stat-num');
  if (!statNums.length) return;

  /**
   * Anima um número de 0 até target em ~1.5s usando easeOutCubic.
   * @param {HTMLElement} el     - elemento a atualizar
   * @param {number}      target - valor final
   * @param {string}      suffix - sufixo ("%", "+", "x", etc.)
   */
  function animateCount(el, target, suffix) {
    const duration = 1500;
    const startTime = performance.now();

    function step(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easeOutCubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(ease * target);

      el.textContent = value.toLocaleString('pt-BR') + suffix;

      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('pt-BR') + suffix;
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';

        animateCount(el, target, suffix);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  statNums.forEach(el => observer.observe(el));
})();

/* ============================================================
   5. QUIZ INTERATIVO
   ============================================================ */
(function initQuiz() {

  /* ---------- BANCO DE PERGUNTAS ---------- */
  const questions = [
    {
      question: 'Qual prática agrícola consiste na alternância de diferentes culturas em uma mesma área para preservar a fertilidade do solo?',
      options: [
        'Monocultura extensiva',
        'Rotação de culturas',
        'Irrigação por inundação',
        'Uso de herbicidas seletivos',
      ],
      correct: 1,
    },
    {
      question: 'O que é a compostagem?',
      options: [
        'Uso de pesticidas químicos para fertilizar o solo',
        'Técnica de irrigação subterrânea',
        'Decomposição controlada de matéria orgânica para produzir adubo natural',
        'Método de armazenamento de grãos em silos',
      ],
      correct: 2,
    },
    {
      question: 'Qual é o principal objetivo do controle biológico de pragas?',
      options: [
        'Aumentar a produção de agrotóxicos',
        'Usar organismos naturais para regular populações de pragas sem agrotóxicos',
        'Eliminar completamente qualquer inseto da lavoura',
        'Aumentar a resistência das plantas transgênicas',
      ],
      correct: 1,
    },
    {
      question: 'Qual sistema integra pastagem, árvores e cultivos agrícolas favorecendo o sequestro de carbono e a biodiversidade?',
      options: [
        'Monocultura irrigada',
        'Hidroponia vertical',
        'Sistema agroflorestal',
        'Pecuária confinada',
      ],
      correct: 2,
    },
    {
      question: 'Por que as matas ciliares são importantes para a agricultura sustentável?',
      options: [
        'Aumentam o rendimento de grãos diretamente',
        'Protegem mananciais, evitam erosão e garantem a biodiversidade local',
        'Facilitam o uso de maquinário pesado',
        'Reduzem a necessidade de irrigação artificial',
      ],
      correct: 1,
    },
    {
      question: 'Qual método de irrigação é mais eficiente e sustentável em termos de consumo de água?',
      options: [
        'Irrigação por inundação',
        'Irrigação por aspersão convencional',
        'Irrigação por gotejamento',
        'Chuva artificial por nuvens',
      ],
      correct: 2,
    },
    {
      question: 'O que caracteriza a agricultura regenerativa em relação à agricultura sustentável convencional?',
      options: [
        'Visa apenas manter o status quo ambiental sem degradar',
        'Foca exclusivamente no aumento de produtividade a qualquer custo',
        'Tem como objetivo restaurar ativamente os ecossistemas e recuperar solos degradados',
        'Proíbe o uso de qualquer maquinário agrícola',
      ],
      correct: 2,
    },
    {
      question: 'Qual fonte de energia renovável pode ser gerada a partir de resíduos orgânicos produzidos nas propriedades rurais?',
      options: [
        'Energia solar fotovoltaica',
        'Energia eólica',
        'Energia nuclear',
        'Biogás',
      ],
      correct: 3,
    },
    {
      question: 'Por que a biodiversidade é essencial para a segurança alimentar?',
      options: [
        'Porque facilita a mecanização agrícola',
        'Porque garante polinizadores e equilíbrio ecológico que sustentam as colheitas',
        'Porque permite o uso ilimitado de defensivos químicos',
        'Porque elimina a necessidade de rotação de culturas',
      ],
      correct: 1,
    },
    {
      question: 'Qual das opções abaixo representa uma prática de conservação do solo?',
      options: [
        'Aragem profunda constante sem cobertura vegetal',
        'Queima de resíduos agrícolas a cada safra',
        'Uso de cobertura morta (mulching) e plantio direto',
        'Compactação do solo por maquinário pesado',
      ],
      correct: 2,
    },
  ];

  /* ---------- ELEMENTOS DO DOM ---------- */
  const startBtn    = document.getElementById('startQuizBtn');
  const restartBtn  = document.getElementById('restartBtn');
  const prevBtn     = document.getElementById('prevBtn');
  const nextBtn     = document.getElementById('nextBtn');

  const quizStart   = document.getElementById('quizStart');
  const quizPlay    = document.getElementById('quizPlay');
  const quizResult  = document.getElementById('quizResult');

  const progressBar = document.getElementById('progressBar');
  const quizCounter = document.getElementById('quizCounter');
  const quizQuestion= document.getElementById('quizQuestion');
  const quizOptions = document.getElementById('quizOptions');

  const resultIcon  = document.getElementById('resultIcon');
  const resultTitle = document.getElementById('resultTitle');
  const resultScore = document.getElementById('resultScore');
  const resultMsg   = document.getElementById('resultMsg');
  const quizProg    = document.querySelector('.quiz-progress');

  if (!startBtn) return; // Quiz não está na página

  /* ---------- ESTADO ---------- */
  let currentIndex  = 0;
  let answers       = new Array(questions.length).fill(null); // null = não respondida
  let quizFinished  = false;

  /* ---------- HELPERS ---------- */

  /** Mostra/oculta elementos com hidden */
  function show(el) { el.hidden = false; }
  function hide(el) { el.hidden = true; }

  /** Atualiza a barra de progresso e o contador */
  function updateProgress() {
    const pct = ((currentIndex + 1) / questions.length) * 100;
    progressBar.style.width = pct + '%';
    quizProg.setAttribute('aria-valuenow', currentIndex + 1);
    quizCounter.textContent = `Pergunta ${currentIndex + 1} de ${questions.length}`;
  }

  /** Renderiza a pergunta atual */
  function renderQuestion() {
    const q = questions[currentIndex];
    quizQuestion.textContent = q.question;

    // Limpa opções anteriores
    quizOptions.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];

    q.options.forEach((optText, idx) => {
      const li  = document.createElement('li');
      li.className = 'quiz-option';
      li.setAttribute('data-letter', letters[idx]);
      li.setAttribute('role', 'button');
      li.setAttribute('tabindex', '0');
      li.setAttribute('aria-pressed', 'false');
      li.textContent = optText;

      // Restaura estado caso já tenha respondido
      if (quizFinished) {
        // Exibe gabarito
        if (idx === q.correct) {
          li.classList.add('quiz-option--correct');
        } else if (answers[currentIndex] === idx && idx !== q.correct) {
          li.classList.add('quiz-option--wrong');
        }
        li.style.pointerEvents = 'none';
      } else if (answers[currentIndex] !== null) {
        if (idx === q.correct) {
          li.classList.add('quiz-option--correct');
        } else if (answers[currentIndex] === idx) {
          li.classList.add('quiz-option--wrong');
        }
        li.style.pointerEvents = 'none';
      }

      // Evento de clique
      li.addEventListener('click', () => handleAnswer(idx));
      li.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleAnswer(idx);
        }
      });

      quizOptions.appendChild(li);
    });

    // Botões de navegação
    prevBtn.disabled = currentIndex === 0;

    if (currentIndex === questions.length - 1) {
      nextBtn.textContent = 'Ver Resultado →';
    } else {
      nextBtn.textContent = 'Próxima →';
    }

    updateProgress();
  }

  /** Trata a seleção de uma resposta */
  function handleAnswer(selectedIdx) {
    if (answers[currentIndex] !== null) return; // Já respondeu

    answers[currentIndex] = selectedIdx;
    const q = questions[currentIndex];

    const options = quizOptions.querySelectorAll('.quiz-option');
    options.forEach((li, idx) => {
      li.style.pointerEvents = 'none';
      li.setAttribute('aria-pressed', 'false');

      if (idx === q.correct) {
        li.classList.add('quiz-option--correct');
      } else if (idx === selectedIdx) {
        li.classList.add('quiz-option--wrong');
      }
    });

    // Se for a última pergunta, libera o botão para ir ao resultado
    if (currentIndex === questions.length - 1) {
      nextBtn.textContent = 'Ver Resultado →';
    }
  }

  /** Calcula e exibe resultado final */
  function showResult() {
    quizFinished = true;
    hide(quizPlay);
    show(quizResult);

    const correct = answers.filter((ans, idx) => ans === questions[idx].correct).length;
    const pct     = Math.round((correct / questions.length) * 100);

    resultScore.textContent = `${correct} / ${questions.length} corretas (${pct}%)`;

    if (pct <= 40) {
      resultIcon.textContent = '🌱';
      resultTitle.textContent = 'Continue aprendendo!';
      resultMsg.textContent   = 'Continue aprendendo sobre sustentabilidade. Cada passo conta na construção de um futuro mais verde.';
    } else if (pct <= 70) {
      resultIcon.textContent = '🌿';
      resultTitle.textContent = 'Bom conhecimento!';
      resultMsg.textContent   = 'Você demonstra bom entendimento sobre agricultura sustentável. Continue explorando o conteúdo para ir ainda mais longe!';
    } else {
      resultIcon.textContent = '🌳';
      resultTitle.textContent = 'Excelente! Você domina o tema.';
      resultMsg.textContent   = 'Parabéns! Seu conhecimento sobre sustentabilidade e agricultura consciente é impressionante. Compartilhe esse saber!';
    }
  }

  /** Reinicia o quiz ao estado inicial */
  function resetQuiz() {
    currentIndex  = 0;
    answers       = new Array(questions.length).fill(null);
    quizFinished  = false;

    hide(quizResult);
    hide(quizPlay);
    show(quizStart);
  }

  /* ---------- EVENTOS ---------- */

  startBtn.addEventListener('click', () => {
    hide(quizStart);
    show(quizPlay);
    renderQuestion();
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      renderQuestion();
    } else {
      // Ultima pergunta — ir para resultado
      showResult();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  });

  restartBtn.addEventListener('click', resetQuiz);

})();

/* ============================================================
   6. FORMULÁRIO DE CONTATO
   ============================================================ */
(function initForm() {
  const form     = document.getElementById('contatoForm');
  const feedback = document.getElementById('formFeedback');

  if (!form) return;

  function showFeedback(msg, isError = false) {
    feedback.textContent = msg;
    feedback.className = 'form-feedback' + (isError ? ' form-feedback--error' : '');

    // Limpa após 5 segundos
    setTimeout(() => {
      feedback.textContent = '';
      feedback.className = 'form-feedback';
    }, 5000);
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();

    const nome     = form.nome.value.trim();
    const email    = form.email.value.trim();
    const assunto  = form.assunto.value;
    const mensagem = form.mensagem.value.trim();

    // Validações
    if (!nome) {
      showFeedback('Por favor, informe seu nome.', true);
      form.nome.focus();
      return;
    }

    if (!email || !validateEmail(email)) {
      showFeedback('Informe um e-mail válido.', true);
      form.email.focus();
      return;
    }

    if (!assunto) {
      showFeedback('Selecione um assunto.', true);
      form.assunto.focus();
      return;
    }

    if (!mensagem || mensagem.length < 10) {
      showFeedback('Sua mensagem deve ter ao menos 10 caracteres.', true);
      form.mensagem.focus();
      return;
    }

    // Simula envio (sem backend)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando…';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar Mensagem';
      showFeedback('✅ Mensagem enviada com sucesso! Entraremos em contato em breve.');
    }, 1200);
  });

})();

/* ============================================================
   7. LINK ATIVO COM DESTAQUE VISUAL (nav__link--active via CSS)
   ============================================================ */
/* Adicionado dinamicamente pelo scrollSpy acima */

/* ============================================================
   8. ANCORAGEM SUAVE COM OFFSET DO HEADER FIXO
   ============================================================ */
(function initSmoothScroll() {
  const headerHeight = () => document.querySelector('.header')?.offsetHeight || 0;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight() - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
