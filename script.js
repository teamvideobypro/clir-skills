document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Interactive 4-Stage Micro Skill-Building Cycle
  const cycleData = {
    review: {
      num: '01',
      title: 'Review',
      action: "Assess the skill and tailor content to the organization's needs.",
      output: 'A focused, tailored session'
    },
    instruct: {
      num: '02',
      title: 'Instruct',
      action: 'The coach teaches the core concepts and sets up the real-work application.',
      output: 'A specific assignment'
    },
    apply: {
      num: '03',
      title: 'Apply',
      action: 'Leaders use the skill in daily work on their live business challenge until the next session.',
      output: 'Measurable progress on the challenge'
    },
    reflect: {
      num: '04',
      title: 'Reflect',
      action: 'The cohort shares results; the coach reinforces lessons and calibrates next steps.',
      output: 'Lessons learned and next adjustments'
    }
  };

  const cycleNodes = document.querySelectorAll('.cycle-node');
  const cycleNum = document.getElementById('cycleNum');
  const cycleTitle = document.getElementById('cycleTitle');
  const cycleAction = document.getElementById('cycleAction');
  const cycleOutput = document.getElementById('cycleOutput');

  cycleNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const key = node.dataset.cycle;
      const data = cycleData[key];
      if (!data) return;

      cycleNodes.forEach((n) => {
        n.classList.remove('is-active');
        n.setAttribute('aria-selected', 'false');
      });
      node.classList.add('is-active');
      node.setAttribute('aria-selected', 'true');

      cycleNum.textContent = data.num;
      cycleTitle.textContent = data.title;
      cycleAction.textContent = data.action;
      cycleOutput.textContent = data.output;
    });
  });

  // 3. Interactive Real-Work Application Examples
  const appData = {
    strategy: {
      title: 'Mastering Strategic Thinking',
      desc: "Reframe the team's top priority against company strategy—eliminating low-value work and aligning resources to executive goals."
    },
    problem: {
      title: 'Unlocking Problem Solving',
      desc: 'Find the root cause of a live operational or customer problem instead of applying temporary workarounds.'
    },
    execution: {
      title: 'Driving Focused Execution',
      desc: 'Set and track three clear measures for a stalled initiative so accountability and momentum stay visible.'
    },
    messaging: {
      title: 'Developing Clear Messaging',
      desc: 'Rewrite and deliver a key update to the team or senior stakeholders so the ask and rationale are unmistakable.'
    },
    change: {
      title: 'Revamping Change Leadership',
      desc: 'Plan the rollout of an organizational or process change the unit is facing, addressing adoption barriers early.'
    }
  };

  const drawerTabs = document.querySelectorAll('.drawer-tab');
  const appSkillTitle = document.getElementById('appSkillTitle');
  const appSkillDesc = document.getElementById('appSkillDesc');

  drawerTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.app;
      const data = appData[key];
      if (!data) return;

      drawerTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      appSkillTitle.textContent = data.title;
      appSkillDesc.textContent = data.desc;
    });
  });

  // 4. Modals (Booking & Free Resources)
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const overlays = document.querySelectorAll('.modal-overlay');

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    overlays.forEach((overlay) => {
      overlay.hidden = true;
    });
    document.body.style.overflow = '';
  }

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.dataset.openModal);
    });
  });

  closeModalBtns.forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  overlays.forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // 5. Booking Modal Slot Selection & Form Submit
  const slotBtns = document.querySelectorAll('.slot-btn');
  let selectedSlot = 'Tue, 10:00 AM ET';

  slotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      slotBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedSlot = btn.dataset.slot;
    });
  });

  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookingSuccessMsg = document.getElementById('bookingSuccessMsg');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('bookingName').value.trim();
      const interest = document.getElementById('bookingInterest').value;
      bookingForm.hidden = true;
      bookingSuccess.hidden = false;
      bookingSuccessMsg.textContent = `Thank you, ${name}. Your 20-minute consultation request for "${interest}" (${selectedSlot}) has been noted.`;
    });
  }

  // 6. Free Resources Modal Tip Tabs & Form Submit
  const tipData = {
    strategy: {
      badge: 'STRATEGY · TWELVE SKILLS',
      title: 'Mastering Strategic Thinking',
      bullets: [
        '<strong>Connect daily work to enterprise strategy:</strong> Ask "How does this priority move our top-level objective?" before approving new tasks.',
        '<strong>Spot emerging patterns early:</strong> Dedicate 30 minutes weekly to reviewing customer friction and market shifts.'
      ]
    },
    communication: {
      badge: 'COMMUNICATION · TWELVE SKILLS',
      title: 'Developing Clear Messaging',
      bullets: [
        '<strong>Lead with the headline:</strong> State the decision, action, or recommendation in the first two sentences.',
        '<strong>Tailor to the stakeholder:</strong> Frame operational updates around business impact when briefing senior executives.'
      ]
    },
    teams: {
      badge: 'TEAMS · TWELVE SKILLS FOR TEAMS',
      title: 'Building 1% Marginal Gains',
      bullets: [
        '<strong>Make improvement collective:</strong> Every team member commits to one 1% habit shift they can apply tomorrow.',
        '<strong>Align with TESE:</strong> Translate, Envision, Socialize, and Establish a unified team direction.'
      ]
    },
    results: {
      badge: 'RESULTS · TWELVE SKILLS',
      title: 'Driving Focused Execution',
      bullets: [
        '<strong>Limit work in progress:</strong> Pick three high-leverage measures for a stalled initiative and review them weekly.',
        '<strong>Close the loop:</strong> End every team check-in with clear owners, deliverables, and dates.'
      ]
    }
  };

  const tipTabs = document.querySelectorAll('.tip-tab');
  const tipBadge = document.getElementById('tipBadge');
  const tipTitle = document.getElementById('tipTitle');
  const tipBullets = document.getElementById('tipBullets');

  tipTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.tip;
      const data = tipData[key];
      if (!data) return;

      tipTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      tipBadge.textContent = data.badge;
      tipTitle.textContent = data.title;
      tipBullets.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
    });
  });

  const resourcesForm = document.getElementById('resourcesForm');
  const resourcesSuccess = document.getElementById('resourcesSuccess');

  if (resourcesForm) {
    resourcesForm.addEventListener('submit', (e) => {
      e.preventDefault();
      resourcesForm.hidden = true;
      resourcesSuccess.hidden = false;
    });
  }

  // 7. Newsletter Form Feedback
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm && newsletterFeedback) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail').value.trim();
      newsletterFeedback.textContent = `Subscribed ${email}. Your first Twelve Skills tip sheet is on the way.`;
      newsletterFeedback.hidden = false;
      newsletterForm.reset();
    });
  }

  // 8. Numbered Accordion (How It Works)
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const icon = trigger.querySelector('.acc-icon');
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.accordion-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
        other.querySelector('.accordion-body').hidden = true;
        other.querySelector('.acc-icon').textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        body.hidden = false;
        icon.textContent = '−';
      }
    });
  });

  // 9. Quote Switcher (Why Organizations Trust CLIR Skills)
  const quotes = [
    {
      role: 'EXECUTIVE SPONSOR',
      name: '[Sponsor Name]',
      title: '[VP / L&D Leader, Company]',
      text: '“[Placeholder: Executive sponsor quote highlighting measurable business outcomes and stronger leadership bench strength during the program.]”'
    },
    {
      role: 'PROGRAM PARTICIPANT',
      name: '[Participant Name]',
      title: '[Technical Specialist Promoted to Manager, Company]',
      text: '“[Placeholder: Participant quote from a technical specialist promoted into a leadership role who applied the Twelve Skills on a live project.]”'
    }
  ];
  let quoteIdx = 0;
  const prevQuoteBtn = document.getElementById('prevQuoteBtn');
  const nextQuoteBtn = document.getElementById('nextQuoteBtn');
  const quoteRoleBadge = document.getElementById('quoteRoleBadge');
  const quoteAuthorName = document.getElementById('quoteAuthorName');
  const quoteAuthorTitle = document.getElementById('quoteAuthorTitle');
  const featuredQuoteText = document.getElementById('featuredQuoteText');

  function renderQuote(idx) {
    const q = quotes[idx];
    if (!q) return;
    quoteRoleBadge.textContent = q.role;
    quoteAuthorName.textContent = q.name;
    quoteAuthorTitle.textContent = q.title;
    featuredQuoteText.textContent = q.text;
  }

  if (prevQuoteBtn && nextQuoteBtn) {
    prevQuoteBtn.addEventListener('click', () => {
      quoteIdx = (quoteIdx - 1 + quotes.length) % quotes.length;
      renderQuote(quoteIdx);
    });
    nextQuoteBtn.addEventListener('click', () => {
      quoteIdx = (quoteIdx + 1) % quotes.length;
      renderQuote(quoteIdx);
    });
  }

  // 10. Scroll-triggered Reveal Animations (Sterling Framer style)
  const revealTargets = document.querySelectorAll(
    '.editorial-split, .stat-card, .horiz-card, .step-card, .cycle-explorer-card, .application-drawer-card, .process-card, .founder-card-dark, .stagger-quote-card, .insight-card, .final-cta-inner'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }
});
