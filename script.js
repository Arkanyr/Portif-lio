const tooltip = document.getElementById('tooltip');
const scrollButtons = document.querySelectorAll('[data-action="scroll"]');
const commandOpen = document.getElementById('commandOpen');
const commandInput = document.getElementById('commandInput');
const commandMenu = document.getElementById('commandMenu');
const themeToggle = document.getElementById('themeToggle');
const skillTabs = document.querySelectorAll('.skills-tabs button');
const skillGroups = document.querySelectorAll('.skill-group');
const filterButtons = document.querySelectorAll('.filter-bar button');
const projectCards = document.querySelectorAll('.project-card');
const projectModal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.querySelector('.modal__close');
const modalBackdrop = projectModal?.querySelector('.modal__backdrop');
const form = document.querySelector('.contact__form');

const projectData = {
  manual: {
    title: 'Manual Visual de Marca',
    body: `
      <p><strong>O Problema:</strong> Marca precisava ser legível em digital e impresso.</p>
      <p><strong>A Solução:</strong> Criei um guia visual com grid exposto, tipografia forte e contraste seguro.</p>
      <p><strong>O Resultado:</strong> Manual pronto para aplicação em identidade e materiais didáticos.</p>
      <div class="modal-gallery">
        <img src="img/projeto1-foto1.jpg" alt="Página 1 do Manual">
        <img src="img/projeto1-foto2.jpg" alt="Página 2 do Manual">
        <img src="img/projeto1-foto3.jpg" alt="Aplicação em camiseta">
      </div>
    `
  },
  painel: {
    title: 'Painel de Capacidades',
    body: '<p><strong>O Problema:</strong> Habilidades técnicas estavam dispersas e pouco compreensíveis.</p><p><strong>A Solução:</strong> Estruturei um painel estilo gerenciador de sistema, com categorias e status claros.</p><p><strong>O Resultado:</strong> Apresentação objetiva, visual e acessível para recrutadores e alunos.</p>'
  },
  curso: {
    title: 'Curso Didático Online',
    body: '<p><strong>O Problema:</strong> Conteúdo técnico sem contexto prático para o público leigo.</p><p><strong>A Solução:</strong> Desenhei um formato de estudo de caso com passos explicativos e exemplos visuais.</p><p><strong>O Resultado:</strong> Experiência educativa com aprendizado ativo e visual memorável.</p>'
  }
};

scrollButtons.forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    const targetId = button.dataset.target;
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (commandMenu && commandMenu.classList.contains('active') && button.closest('.command-menu')) {
      commandMenu.classList.remove('active');
      commandMenu.setAttribute('aria-hidden', 'true');
    }
  });
});

if (commandOpen && commandMenu) {
  commandOpen.addEventListener('click', () => {
    const open = commandMenu.classList.toggle('active');
    commandMenu.setAttribute('aria-hidden', (!open).toString());
    tooltip.textContent = open
      ? 'Menu de comandos aberto. Escolha uma seção para navegar.'
      : 'Menu de comandos fechado.';
    tooltip.classList.add('visible');
    setTimeout(() => tooltip.classList.remove('visible'), 1800);
  });

  document.addEventListener('click', event => {
    if (!commandMenu.contains(event.target) && event.target !== commandOpen) {
      commandMenu.classList.remove('active');
      commandMenu.setAttribute('aria-hidden', 'true');
    }
  });

  if (commandInput) {
    commandInput.addEventListener('click', () => {
      commandOpen.click();
    });
  }
}

hoverTooltip();

function hoverTooltip() {
  if (!commandInput) return;
  commandInput.addEventListener('mouseover', () => {
    tooltip.textContent = 'Clique para abrir opções rápidas de navegação.';
    tooltip.classList.add('visible');
  });
  commandInput.addEventListener('mouseleave', () => {
    tooltip.classList.remove('visible');
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.body.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', next);
    themeToggle.textContent = next === 'light' ? 'Dark' : 'Light';
  });
}

skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    skillTabs.forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    skillGroups.forEach(group => {
      group.classList.toggle('active', group.dataset.group === target);
    });
  });
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      card.style.display = filter === 'all' || card.dataset.category === filter ? 'grid' : 'none';
    });
  });
});

projectCards.forEach(card => {
  const open = card.querySelector('.project-open');
  if (open) {
    open.addEventListener('click', () => {
      const id = open.dataset.project;
      const item = projectData[id];
      if (item) {
        modalTitle.innerHTML = item.title;
        modalBody.innerHTML = item.body;
        projectModal.classList.add('active');
      }
    });
  }
});

[modalClose, modalBackdrop].forEach(node => {
  if (node) {
    node.addEventListener('click', () => {
      projectModal.classList.remove('active');
    });
  }
});

if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    alert('Formulário simulado: pronto para enviar!');
  });
}

const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('mousemove', event => {
    const x = (event.clientX / window.innerWidth - 0.5) * 30;
    const y = (event.clientY / window.innerHeight - 0.5) * 30;
    hero.style.setProperty('--hero-x', `${x}px`);
    hero.style.setProperty('--hero-y', `${y}px`);
  });
}
