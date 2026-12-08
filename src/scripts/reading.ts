const article = document.querySelector<HTMLElement>('[data-entry]');
const body = document.querySelector<HTMLElement>('[data-article-body]');
const progress = document.querySelector<HTMLProgressElement>('[data-reading-progress]');

if (article && body && progress) {
  progress.hidden = false;
  let pending = false;
  const update = () => {
    pending = false;
    const { top, height } = article.getBoundingClientRect();
    const available = Math.max(1, height - window.innerHeight);
    progress.value = Math.max(0, Math.min(100, (-top / available) * 100));
  };
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  new ResizeObserver(schedule).observe(article);
  schedule();

  const sources = Array.from(body.querySelectorAll<HTMLElement>('pre[data-language="mermaid"] > code, pre > code.language-mermaid'));
  if (sources.length) void drawDiagrams(sources, article.dataset.diagramError ?? '');
}

async function drawDiagrams(sources: HTMLElement[], errorText: string) {
  const showError = (source: HTMLElement) => {
    const message = document.createElement('p');
    message.className = 'translation-note';
    message.textContent = errorText;
    source.parentElement?.before(message);
  };
  try {
    const { default: mermaid } = await import('mermaid');
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'neutral', suppressErrorRendering: true, htmlLabels: false });
    for (const [index, source] of sources.entries()) {
      try {
        const { svg } = await mermaid.render(`entry-diagram-${index}`, source.textContent ?? '');
        const figure = document.createElement('figure');
        figure.className = 'entry-diagram';
        figure.innerHTML = svg;
        source.parentElement?.replaceWith(figure);
      } catch {
        showError(source);
      }
    }
  } catch {
    sources.forEach(showError);
  }
}
