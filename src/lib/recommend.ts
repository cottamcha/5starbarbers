import { steps, tops, textureAdvice, upkeep, sideReferences } from '../data/finder.ts';
import { photos } from '../data/photos.ts';
export function recommend(answers: number[]) {
  const [length, texture, sides, care, beard] = answers;
  const top = tops.find(
    (t) =>
      t.lengths.includes(length) &&
      (!t.textures || t.textures.includes(texture)) &&
      (!t.styling || t.styling.includes(care)),
  );
  if (!top) throw Error('Add a recommendation for this combination');
  const choices = steps.map((step, i) => [step.label, step.choices[answers[i]][0]]);
  const finish = choices[2][1];
  const title = top.name + ' / ' + finish.toLowerCase();
  const notes = [
    top.ask,
    length === 0 ? '' : textureAdvice[texture],
    sides === 4
      ? 'Keep the sides natural with no fade.'
      : finish +
        ' on the sides.' +
        (care === 0 && sides < 3 ? ' Leave a little shadow for a softer grow-out.' : ''),
    length === 0
      ? care === 0
        ? 'Keep the finish natural.'
        : 'Keep the outline crisp.'
      : upkeep[care],
    beard === 0
      ? sides === 4
        ? 'Shape the beard and tidy the cheek line.'
        : 'Blend the sideburns into the beard and tidy the cheek line.'
      : '',
  ]
    .filter(Boolean)
    .join(' ');
  const ids = [top.image, sideReferences[sides], beard === 0 ? 'beard' : ''];
  const refs = [...new Set(ids.filter(Boolean))].map((id) => photos.find((p) => p.id === id)!);
  const caption =
    ['Top', sides === 4 ? '' : 'sides', beard === 0 ? 'beard' : ''].filter(Boolean).join(' / ') +
    ' reference';
  return { title, choices, notes, refs, caption };
}
export type Card = ReturnType<typeof recommend>;
