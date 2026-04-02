import markdownItContainer from 'markdown-it-container';
import markdownItEmoji from 'markdown-it-emoji';

export function extendMarkdownIt(md: any) {

  md.use(markdownItEmoji);

  md.use(markdownItContainer, 'alert', {
    validate: () => true,
    render: (tokens: any, idx: number) => {
      return tokens[idx].nesting === 1
        ? '<div class="alert">'
        : '</div>';
    }
  });

  md.use(markdownItContainer, 'spoiler', {
    marker: '?',
    validate: () => true,
    render: (tokens: any, idx: number) => {
      return tokens[idx].nesting === 1
        ? '<div class="spoiler"><details><summary>Спойлер</summary>'
        : '</details></div>';
    }
  });

  return md;
}