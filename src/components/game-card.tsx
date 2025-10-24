import type { GameRecommendation } from '@/mock/mock-data';

interface Props {
  game: GameRecommendation;
}

export function GameCard(props: Props) {
  return (
    <article className="aspect-square rounded-md overflow-hidden">
      <img src={props.game.coverImageUrl} alt="" />
    </article>
  );
}
