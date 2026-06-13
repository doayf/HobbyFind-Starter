'use client';

import { useCallback } from 'react';
import { HobbyGrid } from '@/components/hobby/hobby-grid';
import type { Hobby } from '@/lib/data/hobbies';

interface CategoryHobbyGridProps {
  hobbies: Hobby[];
  selectedCategory: Hobby['category'];
}

export function CategoryHobbyGrid({ hobbies, selectedCategory }: CategoryHobbyGridProps) {
  const handleBookmarkToggle = useCallback((id: string, isBookmarked: boolean) => {
    console.log('Bookmark toggle', id, isBookmarked);
  }, []);

  return (
    <HobbyGrid
      hobbies={hobbies}
      selectedCategory={selectedCategory}
      onBookmarkToggle={handleBookmarkToggle}
    />
  );
}
