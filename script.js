// ─── PARTICLES ───
const container = document.getElementById('particles');
for (let i = 0; i < 40; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 4 + 1;
  p.style.cssText = `
    width: ${size}px;
    height: ${size}px;
    left: ${Math.random() * 100}%;
    animation-duration: ${Math.random() * 15 + 10}s;
    animation-delay: ${Math.random() * 10}s;
    opacity: ${Math.random() * 0.5 + 0.1};
  `;
  container.appendChild(p);
}

// ─── NAVBAR: scroll shrink ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll(
  '.glass-card, .oss-glass, .timeline-card, .section-title, .section-tag, ' +
  '.hero-badge, .hero-sub, .hero-cta, .contact-sub, .ref-note'
);

reveals.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

// ─── ACTIVE NAV LINK HIGHLIGHT ───
const sections  = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}`
          ? 'var(--cyan)'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ─── SMOOTH CURSOR GLOW on hover ───
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
    card.style.background =
      `radial-gradient(circle at ${x}% ${y}%, rgba(0,212,255,0.08) 0%, rgba(255,255,255,0.02) 60%)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// ─── OPEN SOURCE CONTRIBUTIONS DATA & MODALS ───
const OSS_REPO_URL = 'https://github.com/TheAlgorithms/Java';

const OSS_CONTRIBUTIONS = [
  {
    id: 'R45-T021',
    issue: '#21',
    time: '19:58',
    title: 'Add contract tests for SelfOrganizingLinkedList',
    summary: 'Added Move-To-Front behavioral contract tests covering empty invariants, tail insertion, search reordering, null handling, and generics.',
    commit: 'b45c302db07fe10bada7fb7a27c0d4126e9cf380',
    files: ['SelfOrganizingLinkedListContractTest.java'],
    tags: ['Java', 'Data Structures', 'Unit Testing', 'Edge Case Testing'],
    bullets: [
      'Added behavioral contract tests for Move-To-Front self-organizing linked lists.',
      'Tested empty-list invariants.',
      'Verified insertion at the tail.',
      'Tested search operation moving elements to the front.',
      'Covered absent elements and null-element handling.',
      'Verified generic-type support.'
    ]
  },
  {
    id: 'R45-T022',
    issue: '#22',
    time: '19:59',
    title: 'Add boundary tests for LongestCommonSubstring',
    summary: 'Added boundary-condition and stress tests covering null/empty inputs, identical/disjoint strings, positional matches, and large inputs.',
    commit: '41df2de2ce415c8af170e4b11a28c72d1e031347',
    files: ['LongestCommonSubstringBoundaryTest.java'],
    tags: ['Java', 'Algorithms', 'Dynamic Programming', 'Edge Case Testing'],
    bullets: [
      'Added comprehensive boundary-condition tests.',
      'Covered null and empty strings.',
      'Tested identical and disjoint strings.',
      'Verified matches at beginning and ending positions.',
      'Tested substring containment.',
      'Included large-input stress testing.'
    ]
  },
  {
    id: 'R45-T023',
    issue: '#23',
    time: '20:02',
    title: 'Cross-check MirrorOfMatrix implementation',
    summary: 'Added property-based cross-check tests verifying involution, square/rectangular dimensions, row-sum invariance, and input immutability.',
    commit: '7ccad3080084cd3ee4900d3da9101a948bcb99f3',
    files: ['MirrorOfMatrixCrossCheckTest.java'],
    tags: ['Java', 'Matrix Operations', 'Unit Testing', 'Code Quality'],
    bullets: [
      'Added property-based cross-check tests.',
      'Verified the involution property: mirroring twice restores the original matrix.',
      'Tested square and rectangular matrix dimensions.',
      'Verified exact element mapping.',
      'Tested row-sum invariance.',
      'Verified original matrix remains unchanged.'
    ]
  },
  {
    id: 'R45-T024',
    issue: '#24',
    time: '20:03',
    title: 'Test invariants of ActivitySelection',
    summary: 'Validated non-overlapping selection invariants, index uniqueness, end-time monotonicity, cardinality bounds, and boundary-sharing intervals.',
    commit: 'c04cbcc063b5cf683ddcbc0ef353f9261f9be5a1',
    files: ['ActivitySelectionInvariantTest.java'],
    tags: ['Java', 'Greedy Algorithms', 'Algorithms', 'Edge Case Testing'],
    bullets: [
      'Tested non-overlapping activity selection.',
      'Verified validity and uniqueness of returned indices.',
      'Checked end-time monotonicity.',
      'Tested cardinality bounds.',
      'Verified fully disjoint and fully overlapping activity cases.',
      'Covered boundary-sharing intervals.'
    ]
  },
  {
    id: 'R45-T025',
    issue: '#25',
    time: '20:03',
    title: 'Make verification repeatable for minKey in PrimMST',
    summary: 'Added repeatable parameterized tests for PrimMST.minKey covering tie-breaking, -1 returns, input non-mutation, and multi-step MST simulation.',
    commit: '463f6c093b996b642dca5c18f17b2b3c4f3a70c8',
    files: ['PrimMSTRepeatableTest.java'],
    tags: ['Java', 'Algorithms', 'Unit Testing', 'Edge Case Testing'],
    bullets: [
      'Added repeatable and parameterized tests.',
      'Verified deterministic and idempotent behavior.',
      'Tested different vertex indices.',
      'Checked the -1 return condition.',
      'Verified lowest-index tie-breaking.',
      'Tested input non-mutation.',
      'Simulated multi-step MST construction.'
    ]
  },
  {
    id: 'R45-T026',
    issue: '#26',
    time: '20:04',
    title: 'Simplify two-digit conversion responsibility in IntegerToEnglish',
    summary: 'Extracted a dedicated convertTwoDigits helper to simplify StringBuilder logic, improve separation of responsibilities, and update unit tests.',
    commit: 'e95a8a1fef0a2355192544f6cd95baea6d7c58b4',
    files: ['IntegerToEnglish.java', 'IntegerToEnglishTest.java'],
    tags: ['Java', 'Code Quality', 'Algorithms', 'Unit Testing'],
    bullets: [
      'Extracted a dedicated convertTwoDigits helper.',
      'Simplified two-digit number conversion.',
      'Reduced complex StringBuilder insertion logic.',
      'Improved separation of responsibilities.',
      'Updated related unit tests.'
    ]
  },
  {
    id: 'R45-T027',
    issue: '#27',
    time: '20:05',
    title: 'Publish runnable example for ClimbingStairs',
    summary: 'Published a runnable main method demonstrating the recurrence relation for n = 0–10 with combinatorial explanation and unit tests.',
    commit: 'b37312434d1b7df071219d9d19d5b347a3fa4007',
    files: ['ClimbingStairs.java', 'ClimbingStairsTest.java'],
    tags: ['Java', 'Dynamic Programming', 'Algorithms', 'Unit Testing'],
    bullets: [
      'Added a runnable main method.',
      'Demonstrated the recurrence relation.',
      'Included examples for input sizes 0–10.',
      'Added a combinatorial explanation for n = 4.',
      'Added unit tests for base cases and recurrence invariants.',
      'Verified main method execution.'
    ]
  },
  {
    id: 'R45-T028',
    issue: '#28',
    time: '20:07',
    title: 'Cover failure behavior of printTree in RedBlackBST',
    summary: 'Hardened printTree against null references, null parent pointers, sentinel nodes, and corrupted links with dedicated failure-behavior tests.',
    commit: '65016362c27b7efc2fa3492720ebe6943b903d33',
    files: ['RedBlackBST.java', 'RedBlackBSTPrintTreeFailureTest.java'],
    tags: ['Java', 'Data Structures', 'Edge Case Testing', 'Code Quality'],
    bullets: [
      'Improved printTree failure handling.',
      'Added null-reference and null-parent-pointer handling.',
      'Covered nil sentinel nodes.',
      'Improved empty-tree behavior.',
      'Added tests for corrupted node links.',
      'Improved testability of tree operations.'
    ]
  },
  {
    id: 'R45-T029',
    issue: '#29',
    time: '20:08',
    title: 'Measure work done by multiply in StrassenMatrixMultiplication',
    summary: 'Added operation counters and standard matrix multiplication cross-validation to verify 7^k leaf scaling and correctness across dimensions.',
    commit: '5a126b50226e120ebc8cc56c4f9870ae107278fd',
    files: ['StrassenMatrixMultiplication.java', 'StrassenMatrixMultiplicationWorkMeasurementTest.java'],
    tags: ['Java', 'Matrix Operations', 'Algorithms', 'Unit Testing'],
    bullets: [
      'Added operation counters for multiplication, addition and subtraction.',
      'Added standard matrix multiplication for cross-validation.',
      'Verified base-case operation counts.',
      'Tested Strassen’s multiplication scaling using 7^k leaf operations.',
      'Validated mathematical correctness across different matrix dimensions.'
    ]
  },
  {
    id: 'R45-T030',
    issue: '#30',
    time: '20:09',
    title: 'Strengthen tests of isEmpty in GenericArrayListQueue',
    summary: 'Expanded isEmpty coverage across add/poll transitions, partial draining/refill cycles, null elements, and a 5,000-item stress test.',
    commit: '10826b6c74850edf4f431f5d7a7965a9f4cbd853',
    files: ['GenericArrayListQueueTest.java'],
    tags: ['Java', 'Data Structures', 'Unit Testing', 'Edge Case Testing'],
    bullets: [
      'Expanded isEmpty test coverage.',
      'Tested initial queue state.',
      'Verified sequential add/poll transitions.',
      'Tested partial draining and refill cycles.',
      'Covered null elements.',
      'Verified repeated peek and poll behavior.',
      'Included a 5,000-item stress test.'
    ]
  }
];

(function initOpenSourceSection() {
  const dashboardModal = document.getElementById('ossDashboardModal');
  const detailModal = document.getElementById('ossDetailModal');
  const dashboardGrid = document.getElementById('ossDashboardGrid');
  const openDashboardBtn = document.getElementById('openOssDashboard');
  const closeDashboardBtn = document.getElementById('closeOssDashboard');
  const closeDetailBtn = document.getElementById('closeOssDetail');
  const doneDetailBtn = document.getElementById('doneOssDetail');
  const backToDashboardBtn = document.getElementById('backToDashboard');
  const filterBar = document.getElementById('ossFilterBar');

  if (!dashboardModal || !detailModal || !dashboardGrid) return;

  let activeFilter = 'all';

  function syncBodyScroll() {
    const anyOpen = !dashboardModal.hidden || !detailModal.hidden;
    document.body.style.overflow = anyOpen ? 'hidden' : '';
  }

  function showModal(modalEl) {
    modalEl.hidden = false;
    requestAnimationFrame(() => {
      modalEl.classList.add('is-open');
    });
    syncBodyScroll();
  }

  function hideModal(modalEl) {
    modalEl.classList.remove('is-open');
    setTimeout(() => {
      modalEl.hidden = true;
      syncBodyScroll();
    }, 220);
  }

  function renderTaskCards(filter) {
    const items = filter === 'all'
      ? OSS_CONTRIBUTIONS
      : OSS_CONTRIBUTIONS.filter(task => task.tags.includes(filter));

    dashboardGrid.innerHTML = '';

    items.forEach(task => {
      const card = document.createElement('article');
      card.className = 'oss-task-card';

      const shortHash = task.commit.slice(0, 7);
      const commitUrl = `${OSS_REPO_URL}/commit/${task.commit}`;

      card.innerHTML = `
        <div class="oss-task-card-top">
          <div class="oss-task-badges">
            <span class="oss-task-id-badge">${task.id}</span>
            <span class="oss-issue-badge">Issue ${task.issue}</span>
          </div>
          <span class="oss-time-badge">${task.time}</span>
        </div>
        <h4 class="oss-task-title">${task.title}</h4>
        <p class="oss-task-summary">${task.summary}</p>
        <div class="oss-task-tags">
          ${task.tags.map(tag => `<span>${tag}</span>`).join('')}
        </div>
        <div class="oss-task-files">
          ${task.files.map(file => `<span class="oss-file-chip">${file}</span>`).join('')}
        </div>
        <div class="oss-task-footer">
          <a href="${commitUrl}" target="_blank" rel="noopener noreferrer" class="oss-commit-link" title="${task.commit}">
            <i class="fa-brands fa-github"></i>
            <span>${shortHash}</span>
          </a>
          <button type="button" class="oss-view-details-btn" data-task-id="${task.id}">
            View Details
            <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      `;

      dashboardGrid.appendChild(card);
    });
  }

  function openTaskDetail(taskId) {
    const task = OSS_CONTRIBUTIONS.find(t => t.id === taskId);
    if (!task) return;

    document.getElementById('ossDetailTaskId').textContent = task.id;
    document.getElementById('ossDetailIssue').textContent = `Issue ${task.issue}`;
    document.getElementById('ossDetailTime').textContent = `Nov 23, 2026 · ${task.time}`;
    document.getElementById('ossDetailTitle').textContent = task.title;

    document.getElementById('ossDetailTags').innerHTML = task.tags
      .map(tag => `<span>${tag}</span>`)
      .join('');

    document.getElementById('ossDetailBullets').innerHTML = task.bullets
      .map(item => `<li>${item}</li>`)
      .join('');

    document.getElementById('ossDetailFiles').innerHTML = task.files
      .map(file => `<span class="oss-file-chip">${file}</span>`)
      .join('');

    document.getElementById('ossDetailCommitHash').textContent = task.commit;
    document.getElementById('ossDetailCommitLink').href = `${OSS_REPO_URL}/commit/${task.commit}`;

    showModal(detailModal);
  }

  renderTaskCards(activeFilter);

  if (openDashboardBtn) {
    openDashboardBtn.addEventListener('click', () => showModal(dashboardModal));
  }

  if (closeDashboardBtn) {
    closeDashboardBtn.addEventListener('click', () => hideModal(dashboardModal));
  }

  if (closeDetailBtn) {
    closeDetailBtn.addEventListener('click', () => hideModal(detailModal));
  }

  if (doneDetailBtn) {
    doneDetailBtn.addEventListener('click', () => hideModal(detailModal));
  }

  if (backToDashboardBtn) {
    backToDashboardBtn.addEventListener('click', () => {
      hideModal(detailModal);
      if (dashboardModal.hidden) {
        showModal(dashboardModal);
      }
    });
  }

  dashboardGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.oss-view-details-btn');
    if (btn) {
      openTaskDetail(btn.dataset.taskId);
    }
  });

  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.oss-filter-btn');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filterBar.querySelectorAll('.oss-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTaskCards(activeFilter);
    });
  }

  document.querySelectorAll('.oss-timeline-node').forEach(node => {
    node.addEventListener('click', () => {
      openTaskDetail(node.dataset.taskId);
    });
  });

  [dashboardModal, detailModal].forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        hideModal(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!detailModal.hidden) {
      hideModal(detailModal);
    } else if (!dashboardModal.hidden) {
      hideModal(dashboardModal);
    }
  });
})();

