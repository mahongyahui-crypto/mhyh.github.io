import { mountStandaloneCaseReader } from './case-reader-modal.js?v=20261230-v70.5';

const ROOT_PREFIX = '../../';
const CASE_CSS_HREF = `${ROOT_PREFIX}case-studies-v59.css?v=20261230-v70.5`;

function ensureCaseReaderStylesheet() {
  const existing = document.querySelector('link[rel="stylesheet"][href*="case-studies-v59.css"]');
  if (existing) return Promise.resolve();
  return new Promise((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CASE_CSS_HREF;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.append(link);
  });
}

function resolveSlug() {
  const fromBody = document.body?.dataset?.projectSlug;
  if (fromBody) return fromBody;
  const segments = window.location.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  return segments[segments.length - 1] || '';
}

async function initStandaloneProjectPage() {
  const root = document.getElementById('projectPageRoot');
  if (!root) return;
  await ensureCaseReaderStylesheet();
  mountStandaloneCaseReader(root, resolveSlug(), { prefix: ROOT_PREFIX });
}

initStandaloneProjectPage();
