import { cardText, drawCard } from './card';
import type { Card } from './recommend';

export function attachExport(parent: HTMLElement, getCard: () => Card) {
  const area = parent.querySelector<HTMLElement>('.export')!;
  const feedback = area.querySelector<HTMLElement>('[data-feedback]')!;
  const manual = area.querySelector('textarea')!;
  const share = area.querySelector<HTMLButtonElement>('[data-share]')!;
  const save = area.querySelector<HTMLButtonElement>('[data-save]')!;
  area.querySelector<HTMLButtonElement>('[data-copy]')!.onclick = async () => {
    const text = cardText(getCard());
    try {
      await navigator.clipboard.writeText(text);
      feedback.textContent = 'Cut Card copied.';
    } catch {
      feedback.textContent = 'Select and copy your details below.';
      manual.hidden = false;
      manual.value = text;
      manual.focus();
      manual.select();
    }
  };
  save.onclick = async () => {
    try {
      save.disabled = true;
      const link = document.createElement('a');
      link.download = 'Five-Stars-Cut-Card.png';
      link.href = await drawCard(getCard());
      document.body.append(link);
      link.click();
      link.remove();
      feedback.textContent = 'Your Cut Card is ready. Check your downloads.';
    } catch {
      feedback.textContent = 'Image unavailable. Copy the details or take a screenshot instead.';
    } finally {
      save.disabled = false;
    }
  };
  if (typeof navigator.share === 'function') {
    share.hidden = false;
    share.onclick = async () => {
      try {
        const card = getCard();
        await navigator.share({ title: card.title, text: cardText(card), url: location.href });
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError'))
          feedback.textContent = 'Sharing unavailable. Save the image or copy your details.';
      }
    };
  }
  return () => {
    feedback.textContent = '';
    manual.hidden = true;
    manual.value = '';
  };
}
