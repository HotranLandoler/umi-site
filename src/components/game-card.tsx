import { Link } from '@tanstack/react-router';
import type { GameRecommendation } from '@/mock/mock-data';

interface Props {
  game: GameRecommendation;
}

export function GameCard(props: Props) {
  return (
    <Link to="/games/$gameId" params={{ gameId: props.game.id }}>
      <article className="aspect-square rounded-md overflow-hidden">
        <img src={props.game.coverImageUrl} alt="" />
      </article>
    </Link>
  );
}
