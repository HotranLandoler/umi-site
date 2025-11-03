export interface GameRecommendation {
  id: string;
  name: string;
  content: string;
  coverImageUrl: string;
  author: Author;
  createdAt: Date;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  type: 'knowledge';
  tags: Tag[];
  author: Author;
  createdAt: Date;
  numLikes: number;
  numComments: number;
}

export interface Tag {
  id: string;
  label: string;
}

export interface Author {
  id: string;
  name: string;
  avatarUrl: string;
}

export const GAMES: GameRecommendation[] = Array.from(
  { length: 16 },
  function mapGame(_, index): GameRecommendation {
    return {
      id: index.toString(),
      name: `游戏${index}`,
      content: `游戏${index}的描述`,
      coverImageUrl: 'https://placehold.co/400',
      author: {
        id: '1',
        name: '作者1',
        avatarUrl: 'https://placehold.co/200',
      },
      createdAt: new Date(2025, 9, 1, 12, 0, 0),
    };
  },
);

export const POSTS: Post[] = Array.from(
  { length: 16 },
  function mapPost(_, index): Post {
    return {
      id: index.toString(),
      title: `帖子${index}`,
      content: `帖子${index}的内容`,
      type: 'knowledge',
      tags: [
        {
          id: '1',
          label: '标签1',
        },
        {
          id: '2',
          label: '标签2',
        },
        {
          id: '3',
          label: '标签3',
        },
        {
          id: '4',
          label: '标签4',
        },
      ],
      author: {
        id: '1',
        name: '作者1',
        avatarUrl: 'https://placehold.co/200',
      },
      createdAt: new Date(2025, 1, 1, 12, 0, 0),
      numLikes: 75,
      numComments: 12,
    };
  },
);

export const TAGS: Tag[] = [
  {
    id: '1',
    label: '标签1',
  },
  {
    id: '2',
    label: '标签2',
  },
  {
    id: '3',
    label: '标签3',
  },
  {
    id: '4',
    label: '标签4',
  },
];
