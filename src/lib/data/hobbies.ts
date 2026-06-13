export type HobbyCategory = 'sports' | 'intellectual' | 'art';
export type CategoryId = HobbyCategory | 'all';

export interface Hobby {
  id: string;
  name: string;
  category: HobbyCategory;
  description: string;
  thumbnail: string;
}

export const categoryLabels: Record<HobbyCategory | 'all', string> = {
  all: '전체',
  sports: '운동형',
  intellectual: '지능형',
  art: '예술형',
};

export const categoryOptions = [
  { id: 'all', label: '전체' },
  { id: 'sports', label: '운동형' },
  { id: 'intellectual', label: '지능형' },
  { id: 'art', label: '예술형' },
] as const;

type CategoryOption = (typeof categoryOptions)[number];
export type HobbyCategoryOption = Extract<CategoryOption, { id: HobbyCategory }>;

export const hobbyCategories = ['sports', 'intellectual', 'art'] as const;

export const categoryRouteOptions = categoryOptions.filter(
  (option): option is HobbyCategoryOption => option.id !== 'all',
);

export const isHobbyCategory = (value: string): value is HobbyCategory =>
  hobbyCategories.includes(value as HobbyCategory);

export const getHobbiesByCategory = (category: HobbyCategory | CategoryId | null): Hobby[] => {
  if (category === 'all' || category === null) {
    return hobbies;
  }

  return hobbyCategories.includes(category as HobbyCategory)
    ? hobbies.filter((hobby) => hobby.category === category)
    : [];
};

export const hobbies: Hobby[] = [
  {
    id: 'jogging',
    name: '조깅/러닝',
    category: 'sports',
    description: '가볍게 달리며 체력을 기르고 마음을 정리해보세요.',
    thumbnail: '/thumbnails/running.jpg',
  },
  {
    id: 'yoga',
    name: '요가',
    category: 'sports',
    description: '유연성과 집중력을 동시에 기르는 편안한 운동입니다.',
    thumbnail: '/thumbnails/yoga.jpg',
  },
  {
    id: 'swimming',
    name: '수영',
    category: 'sports',
    description: '전신 운동으로 활력을 더하고 스트레스를 해소해보세요.',
    thumbnail: '/thumbnails/swimming.jpg',
  },
  {
    id: 'cycling',
    name: '자전거',
    category: 'sports',
    description: '자연을 벗 삼아 달리며 건강한 일상을 만들어보세요.',
    thumbnail: '/thumbnails/cycling.jpg',
  },
  {
    id: 'climbing',
    name: '클라이밍',
    category: 'sports',
    description: '도전적인 움직임으로 체력과 자신감을 함께 높입니다.',
    thumbnail: '/thumbnails/climbing.jpg',
  },
  {
    id: 'dance',
    name: '댄스',
    category: 'sports',
    description: '리듬을 따라 몸을 움직이며 기분 좋은 에너지를 채워보세요.',
    thumbnail: '/thumbnails/dance.jpg',
  },
  {
    id: 'reading',
    name: '독서',
    category: 'intellectual',
    description: '다양한 이야기를 통해 사고의 폭을 넓혀보세요.',
    thumbnail: '/thumbnails/reading.jpg',
  },
  {
    id: 'puzzle',
    name: '퍼즐',
    category: 'intellectual',
    description: '문제 해결 능력과 집중력을 즐겁게 훈련할 수 있습니다.',
    thumbnail: '/thumbnails/puzzle.jpg',
  },
  {
    id: 'chess',
    name: '체스',
    category: 'intellectual',
    description: '전략과 계획을 세워 두뇌를 활성화하는 클래식 게임입니다.',
    thumbnail: '/thumbnails/chess.jpg',
  },
  {
    id: 'programming',
    name: '프로그래밍',
    category: 'intellectual',
    description: '논리적 사고를 활용해 새로운 아이디어를 만드는 활동입니다.',
    thumbnail: '/thumbnails/programming.jpg',
  },
  {
    id: 'language',
    name: '외국어 학습',
    category: 'intellectual',
    description: '새로운 언어로 세상을 넓히고 사고의 유연함을 키워보세요.',
    thumbnail: '/thumbnails/foreign_language_learning.jpg',
  },
  {
    id: 'photography',
    name: '사진 촬영',
    category: 'intellectual',
    description: '관찰력과 표현력을 함께 높여주는 창의적인 취미입니다.',
    thumbnail: '/thumbnails/photography.jpg',
  },
  {
    id: 'drawing',
    name: '그림 그리기',
    category: 'art',
    description: '자유로운 표현으로 감정과 아이디어를 시각화해보세요.',
    thumbnail: '/thumbnails/drawing.jpg',
  },
  {
    id: 'music',
    name: '악기 연주',
    category: 'art',
    description: '소리와 리듬으로 창의성을 키우고 마음을 안정시켜줍니다.',
    thumbnail: '/thumbnails/instrument_playing.jpg',
  },
  {
    id: 'cooking',
    name: '요리',
    category: 'art',
    description: '재료를 조합해 새로운 맛을 만드는 즐거움을 느껴보세요.',
    thumbnail: '/thumbnails/cooking.jpg',
  },
  {
    id: 'calligraphy',
    name: '서예',
    category: 'art',
    description: '섬세한 손놀림으로 집중력과 미감을 기르는 전통 예술입니다.',
    thumbnail: '/thumbnails/calligraphy.jpg',
  },
  {
    id: 'pottery',
    name: '도자기 만들기',
    category: 'art',
    description: '손으로 형태를 빚으며 창의력과 몰입을 동시에 경험해보세요.',
    thumbnail: '/thumbnails/pottery.jpg',
  },
  {
    id: 'gardening',
    name: '정원 가꾸기',
    category: 'art',
    description: '자연과 함께하는 시간으로 마음에 여유를 불어넣어줍니다.',
    thumbnail: '/thumbnails/gardening.jpg',
  },
];
