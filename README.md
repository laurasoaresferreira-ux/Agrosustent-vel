# 🌱 Agrosustentável

**Site educacional interativo sobre sustentabilidade, agricultura consciente e preservação ambiental.**

---

## 📋 Visão Geral

O **Agrosustentável** é um site educacional desenvolvido com HTML5, CSS3 e JavaScript puro — sem frameworks ou bibliotecas externas — com foco em conscientizar sobre práticas agrícolas sustentáveis, conservação dos recursos naturais e produção responsável de alimentos.

---

## 🗂️ Estrutura de Arquivos

```
agrosustentavel/
├── index.html   # Estrutura semântica do site
├── style.css    # Estilização, responsividade e animações
└── script.js    # Interatividade, quiz e animações dinâmicas
```

---

## ✨ Funcionalidades

### 🧭 Navegação
- Header fixo com efeito de glassmorphism (blur + transparência)
- Menu hamburguer para dispositivos móveis com abertura/fechamento por clique ou tecla `Escape`
- Scroll spy: destaca automaticamente o link ativo conforme a seção visível
- Rolagem suave com offset do cabeçalho fixo

### 🌿 Seções de Conteúdo
| Seção | Conteúdo |
|---|---|
| **Hero** | Título, subtítulo, CTAs e ilustração SVG animada |
| **Sustentabilidade** | 4 cards: Solo, Água, Energia Renovável e Biodiversidade |
| **Agricultura** | 4 técnicas: Rotação de Culturas, Compostagem, Agricultura Regenerativa e Controle Biológico |
| **Estatísticas** | 4 números animados via Intersection Observer |
| **Quiz** | Quiz completo de 10 perguntas com múltipla escolha |
| **Contato** | Formulário com validação em tempo real |

### 🎯 Quiz Interativo
- 10 perguntas de múltipla escolha sobre sustentabilidade e agricultura
- Navegação entre perguntas (Anterior / Próxima)
- Barra de progresso animada
- Contador de questões
- Correção automática com destaque visual (✓ correto / ✗ errado)
- Pontuação final com percentual de acertos
- Mensagem personalizada por faixa de desempenho:
  - 0–40%: *"Continue aprendendo sobre sustentabilidade."*
  - 41–70%: *"Bom conhecimento!"*
  - 71–100%: *"Excelente! Você domina o tema."*
- Botão para reiniciar o quiz

### 📊 Estatísticas Animadas
Os números animam com easing suave (`easeOutCubic`) ao entrar na viewport:
- 40% de economia de água
- 60% de redução de resíduos
- 1.200+ espécies protegidas
- 3x mais rendimento com solo saudável

---

## 🎨 Design

### Paleta de Cores
| Nome | Hex | Uso |
|---|---|---|
| Verde escuro | `#1b4332` | Textos principais, header, footer |
| Verde médio | `#2d6a4f` | Botões primários, logo |
| Verde claro | `#52b788` | Ícones, destaques, hover |
| Menta | `#d8f3dc` | Fundos de cards, badges |
| Terra | `#7f5539` | Elementos decorativos |
| Creme | `#f8faf5` | Background principal |

### Tipografia
Fonte do sistema: `'Segoe UI', system-ui, -apple-system, sans-serif`

Escala tipográfica com `clamp()` para fluidez entre breakpoints.

### Animações
- Ilustração SVG do hero com flutuação suave (`floatSvg`)
- Cards com elevação e barra colorida no hover
- Elementos com entrada progressiva via `IntersectionObserver`
- Transições de 250ms em todos os elementos interativos
- Respeita `prefers-reduced-motion` para acessibilidade

---

## 📱 Responsividade

| Breakpoint | Comportamento |
|---|---|
| Desktop (> 1024px) | Layout em grade, hero com 2 colunas |
| Tablet (≤ 768px) | Menu hamburguer, hero em coluna única, ilustração ocultada |
| Mobile (≤ 480px) | Grid de estatísticas em 2 colunas, navegação do quiz empilhada |

---

## ♿ Acessibilidade

- Estrutura HTML semântica (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`)
- Atributos ARIA: `aria-label`, `aria-expanded`, `aria-live`, `aria-required`, `aria-valuenow`, `role`
- Foco visível em todos os elementos interativos
- Contraste de cores adequado (WCAG AA)
- Navegação completa por teclado
- Suporte a leitores de tela com `aria-hidden` em elementos decorativos

---

## 🔍 SEO

```html
<meta name="description" content="..." />
<meta name="keywords"    content="..." />
```

- Hierarquia de headings correta (`h1` → `h2` → `h3`)
- Atributos `lang="pt-BR"` no `<html>`
- Estrutura semântica favorável à indexação

---

## 🚀 Como Usar

1. Faça o download ou clone os três arquivos na mesma pasta:
   ```
   index.html
   style.css
   script.js
   ```

2. Abra o `index.html` diretamente no navegador — não requer servidor.

3. Para publicar online, envie os três arquivos para qualquer hospedagem estática (GitHub Pages, Netlify, Vercel, etc.).

> **Nenhuma dependência externa.** O projeto funciona sem conexão à internet.

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|---|---|---|
| HTML5 | — | Estrutura semântica |
| CSS3 | — | Estilo, layout (Grid/Flexbox), animações |
| JavaScript | ES6+ | Interatividade, quiz, contadores |

APIs Web utilizadas:
- `IntersectionObserver` — animações de entrada e contagem de estatísticas
- `requestAnimationFrame` — animação numérica fluida
- `localStorage` — não utilizado (zero dependência de estado persistente)

---

## 📄 Licença

Conteúdo educacional de uso livre para fins não comerciais.

© 2025 Agrosustentável — Instituto Brasileiro de Educação Ambiental e Agricultura Responsável (IBEAAR)
