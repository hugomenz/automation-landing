import type { PageEvidence, PageImage } from './page.types';

export function labImage(file: string, width: number, height: number, alt: string): PageImage;
export function labImage(file: string, width: number, height: number, alt: string, caption: string): PageEvidence;
export function labImage(file: string, width: number, height: number, alt: string, caption?: string): PageImage | PageEvidence {
  const image: PageImage = { src: `/workflow-evidence/n8n-lab/${file}.png`, width, height, alt };
  return caption === undefined ? image : { ...image, caption };
}
