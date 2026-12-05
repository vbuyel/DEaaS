/* DEaaS interactive controls (English-only multi-page site)
   Vanilla JS only; complements assets/system.js and assets/layout/layout.js */
(() => {
  'use strict';

  const LINEAGE_PATHS = {
    revenue: {
      nodes: ['src-billing', 'src-ga4', 'brz-orders', 'qcl-reconcile', 'gld-revenue'],
      summary: 'Billing API + GA4 -> bronze_orders -> Quality Gate (120 vs 118 rule) -> gold_net_revenue',
      status: 'DQS 98 / Trusted'
    },
    sentiment: {
      nodes: ['src-reviews', 'brz-reviews', 'qcl-schema', 'gld-sentiment'],
      summary: 'Review Parser -> bronze_reviews_raw -> Quality Gate (Dedup + PII mask) -> gold_review_sentiment',
      status: 'DQS 96 / Trusted'
    },
    cohorts: {
      nodes: ['src-mixpanel', 'src-ga4', 'brz-events', 'qcl-freshness', 'gld-cohorts'],
      summary: 'Mixpanel + GA4 -> bronze_product_events -> Quality Gate (Timeliness + Dedup) -> feature_active_cohorts',
      status: 'DQS 97 / Trusted'
    }
  };

  /* 0. Hero background video pause/play control */
  const heroVideo = document.querySelector('[data-hero-video]');
  const pauseBtn = document.querySelector('[data-hero-pause]');

  const syncPauseLabel = () => {
    if (!heroVideo || !pauseBtn) return;
    const paused = heroVideo.paused;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.textContent = paused ? 'Play video' : 'Pause video';
  };

  if (heroVideo && pauseBtn) {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      heroVideo.pause();
    }
    syncPauseLabel();
    pauseBtn.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
      syncPauseLabel();
    });
  }

  /* 1. Accessible tablist controller */
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    const panels = Array.from(group.querySelectorAll('[role="tabpanel"]'));

    const activate = (targetTab) => {
      const panelId = targetTab.getAttribute('aria-controls');
      tabs.forEach((tab) => {
        const active = tab === targetTab;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== panelId;
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = tabs[(index + 1) % tabs.length];
          next.focus();
          activate(next);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          prev.focus();
          activate(prev);
        }
      });
    });
  });

  /* 2. Interactive Data Lineage path highlighter */
  const lineageRoot = document.querySelector('[data-lineage]');
  const lineageButtons = lineageRoot ? Array.from(lineageRoot.querySelectorAll('[data-lineage-metric]')) : [];
  const lineageNodes = lineageRoot ? Array.from(lineageRoot.querySelectorAll('[data-node]')) : [];
  const summaryEl = lineageRoot ? lineageRoot.querySelector('[data-lineage-summary]') : null;
  const badgeEl = lineageRoot ? lineageRoot.querySelector('[data-lineage-badge]') : null;

  const selectMetric = (key) => {
    const cfg = LINEAGE_PATHS[key];
    if (!cfg || !lineageRoot) return;
    lineageButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lineageMetric === key));
    });
    lineageNodes.forEach((node) => {
      const active = cfg.nodes.includes(node.dataset.node);
      node.classList.toggle('is-active', active);
      node.classList.toggle('is-dim', !active);
    });
    if (summaryEl) summaryEl.textContent = cfg.summary;
    if (badgeEl) badgeEl.textContent = cfg.status;
  };

  lineageButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectMetric(btn.dataset.lineageMetric));
  });

  if (lineageRoot) {
    selectMetric('revenue');
  }
})();
