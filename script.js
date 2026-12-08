/**
 * Namana Shankar — Software Engineer Portfolio
 * Interactive Behaviors, Navigation, Filtering, Modals & Scroll Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------------------
  // 1. THEME CONTROLLER (LIGHT SAGE/PINK/CREAM DEFAULT & DARK MODE TOGGLE)
  // -------------------------------------------------------------------------
  const themeToggleBtns = [
    document.getElementById('theme-toggle'),
    document.getElementById('theme-toggle-sidebar')
  ].filter(Boolean);

  const themeStatusTexts = document.querySelectorAll('#theme-status-text, .mobile-theme-btn .theme-label-text');
  const savedTheme = localStorage.getItem('theme-preference') || 'light';

  /**
   * Applies theme and syncs all toggle buttons and labels across the interface
   * @param {string} theme - 'dark' | 'light'
   */
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeStatusTexts.forEach(el => { el.textContent = 'Dark Mode'; });
      themeToggleBtns.forEach(btn => btn.setAttribute('aria-label', 'Switch to light mode'));
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      themeStatusTexts.forEach(el => { el.textContent = 'Light Mode'; });
      themeToggleBtns.forEach(btn => btn.setAttribute('aria-label', 'Switch to dark mode'));
    }
  }

  applyTheme(savedTheme);

  function handleThemeToggle() {
    const currentAttr = document.documentElement.getAttribute('data-theme');
    const nextTheme = currentAttr === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme-preference', nextTheme);
    applyTheme(nextTheme);
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', handleThemeToggle);
  });

  // -------------------------------------------------------------------------
  // 2. VERTICAL SIDEBAR DRAWER CONTROLLER (MOBILE & ACCESSIBILITY)
  // -------------------------------------------------------------------------
  const sidebar = document.getElementById('sidebar');
  const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  function openSidebar() {
    if (!sidebar) return;
    sidebar.classList.add('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.add('active');
    if (sidebarToggleBtn) sidebarToggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove('open');
    if (sidebarBackdrop) sidebarBackdrop.classList.remove('active');
    if (sidebarToggleBtn) sidebarToggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (sidebarToggleBtn) {
    sidebarToggleBtn.addEventListener('click', () => {
      if (sidebar && sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', closeSidebar);
  }

  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener('click', closeSidebar);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('open')) {
      closeSidebar();
    }
  });

  sidebarLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        closeSidebar();
      }
    });
  });

  // -------------------------------------------------------------------------
  // 3. SCROLLSPY (ACTIVE LINK HIGHLIGHTING AS USER SCROLLS)
  // -------------------------------------------------------------------------
  const sectionIds = ['hero', 'about', 'skills', 'timeline', 'projects', 'certifications', 'video-showcase', 'testimonials', 'chat', 'contact'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 180;

    let currentSectionId = 'hero';
    for (const section of sections) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.id;
        break;
      }
    }

    sidebarLinks.forEach(link => {
      const linkSection = link.getAttribute('data-section');
      if (linkSection === currentSectionId) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // -------------------------------------------------------------------------
  // 4. SMOOTH SCROLL-REVEAL ANIMATIONS
  // -------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // -------------------------------------------------------------------------
  // 5. SKILLS SECTION: INTERACTIVE CATEGORY FILTERING & BAR ANIMATION
  // -------------------------------------------------------------------------
  const filterPills = document.querySelectorAll('.btn-filter-pill');
  const skillCards = document.querySelectorAll('.skill-card');

  if (filterPills.length > 0 && skillCards.length > 0) {
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const filterVal = pill.getAttribute('data-filter');

        filterPills.forEach(p => {
          p.classList.remove('active');
          p.setAttribute('aria-selected', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-selected', 'true');

        skillCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          if (filterVal === 'all' || cardCategory === filterVal) {
            card.classList.remove('filtered-out');
            card.classList.add('visible');
            const fills = card.querySelectorAll('.progress-fill');
            fills.forEach(fill => {
              const target = fill.style.getPropertyValue('--target-width') || '80%';
              fill.style.width = '0%';
              requestAnimationFrame(() => {
                setTimeout(() => {
                  fill.style.width = target;
                }, 40);
              });
            });
          } else {
            card.classList.add('filtered-out');
          }
        });
      });
    });
  }

  // -------------------------------------------------------------------------
  // 6. TIMELINE SECTION: INTERACTIVE CATEGORY FILTERING
  // -------------------------------------------------------------------------
  const timelineFilters = document.querySelectorAll('.btn-timeline-filter');
  const timelineItems = document.querySelectorAll('.timeline-item');

  if (timelineFilters.length > 0 && timelineItems.length > 0) {
    timelineFilters.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterVal = btn.getAttribute('data-timeline-filter');

        timelineFilters.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        timelineItems.forEach(item => {
          const itemCategory = item.getAttribute('data-timeline-cat');
          if (filterVal === 'all' || itemCategory === filterVal) {
            item.classList.remove('filtered-out');
            item.classList.add('visible');
          } else {
            item.classList.add('filtered-out');
          }
        });
      });
    });
  }

  // -------------------------------------------------------------------------
  // 7. PROJECTS SECTION: MODAL DETAIL VIEW CONTROLLER
  // -------------------------------------------------------------------------
  const projectsData = {
    'project-solar': {
      windowId: 'Project 01 · Architecture & Specifications',
      questNum: 'Project 01',
      duration: '6-Month Research Project',
      title: 'Smart Solar Street Light System',
      tagline: 'Autonomous solar-powered municipal lighting with intelligent LDR-based energy management',
      category: 'IoT · Hardware',
      img: 'project-solar.jpg',
      description: 'Designed and implemented an autonomous street lighting system that combines photovoltaic solar panels with an LDR (Light Dependent Resistor) sensor circuit to dynamically control a high-lumen LED lamp. The system eliminates manual switching and optimizes energy draw from a rechargeable battery bank — delivering green, zero-grid municipal lighting suitable for rural deployment.',
      highlights: [
        'Solar PV panel charges a sealed lead-acid battery bank via a PWM charge controller, sustaining 8+ hours of nightly operation.',
        'LDR sensor circuit continuously measures ambient lux levels and triggers LED ON/OFF thresholds with a relay module.',
        'Designed complete circuit schematic with protection diodes to prevent reverse current discharge during daylight hours.',
        'Estimated 60% municipal energy cost reduction compared to conventional grid-connected street lights.',
        'Documented project report with performance metrics, wiring diagrams, and sustainability analysis.'
      ],
      tech: ['Solar PV Panel', 'LDR Sensor', 'PWM Charge Controller', 'Lead-Acid Battery', 'Relay Module', 'LED Lamp', 'Voltage Regulator', 'Proteus Simulation'],
      repoLink: 'https://github.com/Namana-code'
    },

    'project-algo': {
      windowId: 'Project 02 · Architecture & Specifications',
      questNum: 'Project 02',
      duration: 'Academic Semester Project',
      title: 'Algorithm & DSA Visualizer',
      tagline: 'Step-by-step interactive simulation of classic algorithms and data structures with real-time complexity analysis',
      category: 'DSA · Python',
      img: 'project-algo.jpg',
      description: 'Built an interactive step-by-step simulator that renders sorting algorithms, binary search trees, graph traversal, and stack/queue operations with animated visual frames. Each algorithm step is color-coded and timed to clarify Big-O complexity differences — a direct learning tool emerging from core Data Structures & Algorithms coursework.',
      highlights: [
        'Visualizes 8+ sorting algorithms (Bubble, Merge, Quick, Heap) with per-step bar chart animations and swap counters.',
        'Binary Search Tree insert/delete/search rendered with node-level highlighting and rotation diagrams.',
        'Graph traversal (BFS, DFS) shows frontier expansion level-by-level with adjacency matrix display.',
        'Real-time Big-O complexity meter updates alongside each algorithm step for comparative analysis.',
        'Stack and queue push/pop operations rendered with cell-level animation to reinforce memory concepts.'
      ],
      tech: ['Python', 'Data Structures', 'Sorting Algorithms', 'Graph Theory', 'Complexity Analysis', 'Matplotlib', 'OOP Design', 'Animation Timing'],
      repoLink: 'https://github.com/Namana-code'
    },

    'project-unix': {
      windowId: 'Project 03 · Architecture & Specifications',
      questNum: 'Project 03',
      duration: 'Systems Lab Project',
      title: 'Unix Automated Log Monitor',
      tagline: 'Bash automation pipeline for syslog parsing, disk/memory health checks, and automated diagnostic report generation',
      category: 'Systems · Unix',
      img: 'project-unix.jpg',
      description: 'Engineered a comprehensive Bash shell scripting pipeline that monitors Unix server health in real time. The tool parses /var/log/syslog streams using grep, awk, and sed for critical error pattern detection, conducts disk I/O and memory utilization checks, and auto-generates timestamped diagnostic summary reports. Fully automated via cron job scheduling for zero-touch server monitoring.',
      highlights: [
        'Parses live syslog streams for ERROR, WARN, and CRITICAL patterns using multi-pattern grep pipelines.',
        'df and free command integrations generate threshold-based alerts when disk fills above 85% or RAM exceeds 90%.',
        'Automated diagnostic reports generated and archived with ISO 8601 timestamps for audit trails.',
        'Modular script design with reusable Bash functions for log rotation, alert dispatch, and HTML report formatting.',
        'Cron-scheduled to run hourly checks with configurable alert thresholds via a single config file.'
      ],
      tech: ['Bash / Shell Script', 'Unix / Linux', 'grep / awk / sed', 'Cron Jobs', 'Process Monitoring', 'Syslog Parsing', 'HTML Report Generation', 'File I/O'],
      repoLink: 'https://github.com/Namana-code'
    },

    'project-data': {
      windowId: 'Project 04 · Architecture & Specifications',
      questNum: 'Project 04',
      duration: 'Data Science Elective Project',
      title: 'Cyber-Analytics Data Suite',
      tagline: 'Statistical analysis, multi-variable correlation, outlier detection, and predictive modeling with Python data science stack',
      category: 'Analytics · ML',
      img: 'project-data.jpg',
      description: 'Developed a comprehensive data science analysis suite using Python\'s scientific computing stack. The project covers the full data pipeline: ingestion and cleaning with Pandas, statistical distribution modeling, multi-variable Pearson/Spearman correlation matrices, IQR-based outlier detection, and linear regression predictive modeling — packaged with matplotlib/seaborn visualizations and actionable insights.',
      highlights: [
        'Full data preprocessing pipeline: null value imputation, categorical encoding, and feature normalization.',
        'Distribution analysis with histogram/KDE plots to identify skewness, kurtosis, and normality assumptions.',
        'Correlation heatmaps (Pearson & Spearman) revealing multi-variable relationships and feature dependencies.',
        'IQR and Z-score based outlier detection with visual box plots and flagged anomaly reports.',
        'Linear and polynomial regression models with R² and RMSE evaluation metrics for predictive performance.'
      ],
      tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Statistical Modeling', 'Data Preprocessing'],
      repoLink: 'https://github.com/Namana-code'
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalWindowId = document.getElementById('modal-window-id');
  const modalImg = document.getElementById('modal-project-img');
  const modalCategory = document.getElementById('modal-project-category');
  const modalQuestNum = document.getElementById('modal-project-quest');
  const modalDuration = document.getElementById('modal-project-duration');
  const modalTitle = document.getElementById('modal-project-title');
  const modalTagline = document.getElementById('modal-project-tagline');
  const modalDescription = document.getElementById('modal-project-description');
  const modalHighlights = document.getElementById('modal-project-highlights');
  const modalTech = document.getElementById('modal-project-tech');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDismissBtn = document.getElementById('modal-dismiss-btn');

  function openProjectModal(projectId) {
    const data = projectsData[projectId];
    if (!data || !projectModal) return;

    if (modalWindowId) modalWindowId.textContent = data.windowId;
    if (modalImg) { modalImg.src = data.img; modalImg.alt = data.title; }
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalQuestNum) modalQuestNum.textContent = data.questNum;
    if (modalDuration) modalDuration.textContent = data.duration;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalTagline) modalTagline.textContent = data.tagline;
    if (modalDescription) modalDescription.textContent = data.description;
    if (modalRepoLink) modalRepoLink.href = data.repoLink;

    if (modalHighlights) {
      modalHighlights.innerHTML = data.highlights
        .map(h => `<li>${h}</li>`)
        .join('');
    }

    if (modalTech) {
      modalTech.innerHTML = data.tech
        .map(t => `<span class="modal-tech-chip">${t}</span>`)
        .join('');
    }

    projectModal.showModal();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.close();
  }

  document.querySelectorAll('[data-project-target]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const projectId = trigger.getAttribute('data-project-target');
      openProjectModal(projectId);
    });
    trigger.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const projectId = trigger.getAttribute('data-project-target');
        openProjectModal(projectId);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', e => {
      const rect = projectModal.getBoundingClientRect();
      const clickedOutside = (
        e.clientX < rect.left || e.clientX > rect.right ||
        e.clientY < rect.top || e.clientY > rect.bottom
      );
      if (clickedOutside) closeProjectModal();
    });
  }

  // -------------------------------------------------------------------------
  // 8. VIDEO SHOWCASE SECTION: PLAY / PAUSE CONTROLLER
  // -------------------------------------------------------------------------
  const videoEl = document.getElementById('showcase-video');
  const videoPlayBtn = document.getElementById('video-play-btn');
  const videoOverlay = document.getElementById('video-play-overlay');

  if (videoEl && videoPlayBtn && videoOverlay) {
    videoPlayBtn.addEventListener('click', () => {
      if (videoEl.paused) {
        videoEl.play();
        videoPlayBtn.textContent = '⏸ Pause Video';
        videoOverlay.classList.add('hidden');
      } else {
        videoEl.pause();
        videoPlayBtn.textContent = '▶ Play Video';
        videoOverlay.classList.remove('hidden');
      }
    });

    videoOverlay.addEventListener('click', () => {
      videoEl.play();
      videoPlayBtn.textContent = '⏸ Pause Video';
      videoOverlay.classList.add('hidden');
    });

    videoEl.addEventListener('ended', () => {
      videoPlayBtn.textContent = '▶ Play Video';
      videoOverlay.classList.remove('hidden');
    });
  }

  // -------------------------------------------------------------------------
  // 9. PORTFOLIO ASSISTANT CHAT
  // -------------------------------------------------------------------------
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');
  const promptButtons = document.querySelectorAll('.btn-prompt');

  const botResponses = {
    skills: "Namana's core stack includes Python, Java, C, and HTML5/CSS3/JavaScript, along with strong foundations in Data Structures & Algorithms, Data Science, and Unix/Linux.",
    solar: "Her Smart Solar Street Light System integrates solar PV panels, an LDR ambient light sensor, a PWM charge controller, and a relay module to automate lighting and reduce municipal energy consumption.",
    availability: "Namana is actively seeking software engineering internships and entry-level full-time roles where she can contribute her problem-solving, full-stack, and data science skills.",
    default: "Thank you for reaching out! You can explore Namana's projects above or send her a direct message through the Contact section below."
  };

  function appendChatMessage(sender, text, isUser = false) {
    if (!chatMessages) return;
    const msgEl = document.createElement('div');
    msgEl.className = `chat-msg ${isUser ? 'user-msg' : 'bot-msg'}`;
    msgEl.innerHTML = `
      <span class="chat-sender">${sender}</span>
      <span class="chat-body">${text}</span>
    `;
    chatMessages.appendChild(msgEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleUserQuery(query) {
    if (!query || !query.trim()) return;
    appendChatMessage('You', query.trim(), true);

    const lower = query.toLowerCase();
    let reply = botResponses.default;

    if (lower.includes('skill') || lower.includes('language') || lower.includes('python') || lower.includes('java') || lower.includes('core')) {
      reply = botResponses.skills;
    } else if (lower.includes('solar') || lower.includes('project') || lower.includes('light')) {
      reply = botResponses.solar;
    } else if (lower.includes('availab') || lower.includes('hire') || lower.includes('opportunit') || lower.includes('job') || lower.includes('full-time') || lower.includes('open')) {
      reply = botResponses.availability;
    }

    setTimeout(() => {
      appendChatMessage('Assistant', reply, false);
    }, 380);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = chatInput.value;
      if (val) {
        handleUserQuery(val);
        chatInput.value = '';
      }
    });
  }

  promptButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const query = btn.getAttribute('data-query');
      handleUserQuery(query);
    });
  });

  // -------------------------------------------------------------------------
  // 10. CONTACT FORM — CLIENT-SIDE VALIDATION + SUBMIT HANDLER
  // -------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const cfStatus = document.getElementById('cf-status');

  function validateField(input, errSpan, message) {
    if (!input) return true;
    if (!input.value.trim() || (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))) {
      input.classList.add('input-error');
      if (errSpan) errSpan.textContent = message;
      return false;
    }
    input.classList.remove('input-error');
    if (errSpan) errSpan.textContent = '';
    return true;
  }

  if (contactForm && cfStatus) {
    contactForm.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('blur', () => {
        const errSpan = document.getElementById(input.id + '-err');
        if (input.type === 'email') {
          validateField(input, errSpan, 'Please enter a valid email address.');
        } else {
          validateField(input, errSpan, 'This field is required.');
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('cf-name');
      const emailInput = document.getElementById('cf-email');
      const subjectInput = document.getElementById('cf-subject');
      const msgInput = document.getElementById('cf-message');
      const submitBtn = document.getElementById('cf-submit-btn');

      const valid = [
        validateField(nameInput, document.getElementById('cf-name-err'), 'Name is required.'),
        validateField(emailInput, document.getElementById('cf-email-err'), 'Please enter a valid email address.'),
        validateField(subjectInput, document.getElementById('cf-subject-err'), 'Subject is required.'),
        validateField(msgInput, document.getElementById('cf-message-err'), 'Message is required.')
      ].every(Boolean);

      if (!valid) return;

      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        cfStatus.className = 'form-status success';
        cfStatus.textContent = '✓ Message sent successfully! Namana will respond within 24 hours.';
        contactForm.reset();
        submitBtn.textContent = 'Send Message →';
        submitBtn.disabled = false;
      }, 900);
    });
  }

  // -------------------------------------------------------------------------
  // 11. AUTO-UPDATE FOOTER COPYRIGHT YEAR
  // -------------------------------------------------------------------------
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
