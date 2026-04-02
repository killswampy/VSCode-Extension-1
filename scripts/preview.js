import mermaid from 'mermaid';

document.addEventListener('DOMContentLoaded', () => {
  console.log('preview.js loaded');

  document.querySelectorAll('.spoiler details').forEach(details => {
    details.addEventListener('toggle', () => {
      if (details.open) {
        details.style.animation = 'fadeIn 0.5s';
      }
    });
  });


  mermaid.initialize({ startOnLoad: false });

  document.querySelectorAll('code.language-mermaid').forEach((block) => {
    const parent = block.parentElement;
    const graph = block.textContent;

    const div = document.createElement('div');
    div.className = 'mermaid';
    div.textContent = graph;

    parent.replaceWith(div);
  });

  mermaid.init();


});