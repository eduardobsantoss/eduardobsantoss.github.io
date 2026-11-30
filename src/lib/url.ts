/** Monta um link respeitando o `base` do Astro (a prévia roda em /novo/). */
export function url(caminho = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${caminho.replace(/^\//, '')}`;
}

export const CONTATO = {
  email: 'barbosa.eduardosan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eduardobarbosadossantos/',
  github: 'https://github.com/eduardobsantoss',
  // whatsapp: pendente
};
