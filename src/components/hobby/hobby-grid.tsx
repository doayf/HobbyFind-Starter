'use client';

import { Hobby, categoryLabels } from '@/lib/data/hobbies';
import { HobbyCard } from './hobby-card';

interface HobbyGridProps {
  hobbies: Hobby[];
  selectedCategory: Hobby['category'] | 'all';
  onBookmarkToggle: (id: string, isBookmarked: boolean) => void;
  visibleCount?: number;
}

export function HobbyGrid({
  hobbies,
  selectedCategory,
  onBookmarkToggle,
  visibleCount,
}: HobbyGridProps) {
  const filteredHobbies =
    selectedCategory === 'all'
      ? hobbies
      : hobbies.filter((hobby) => hobby.category === selectedCategory);

  const displayedHobbies = typeof visibleCount === 'number' ? filteredHobbies.slice(0, visibleCount) : filteredHobbies;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-4">           
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {displayedHobbies.length > 0 ? (
          displayedHobbies.map((hobby) => (
            <HobbyCard
              key={hobby.id}
              hobby={hobby}
              onBookmarkToggle={onBookmarkToggle}
            />
          ))
        ) : (
          <div className="col-span-full rounded-3xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
            선택한 카테고리에 표시할 취미가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
}
