'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bookmark } from 'lucide-react';
import type { Hobby } from '@/lib/data/hobbies';

interface HobbyCardProps {
  hobby: Hobby;
  onBookmarkToggle: (id: string, isBookmarked: boolean) => void;
}

export function HobbyCard({ hobby, onBookmarkToggle }: HobbyCardProps) {
  const categoryClasses = hobby.category === 'sports'
    ? 'bg-primary text-white'
    : hobby.category === 'art'
    ? 'bg-accent text-neutral-dark'
    : 'bg-secondary text-white';

  const categoryLabel = hobby.category === 'sports'
    ? '운동형'
    : hobby.category === 'art'
    ? '예술형'
    : '지능형';

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={hobby.thumbnail}
          alt={hobby.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3 z-10">
          <div className={`rounded-full px-3 py-1 text-xs font-semibold ${categoryClasses}`}>
            {categoryLabel}
          </div>
        </div>

      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold text-neutral-dark mb-2 line-clamp-2">{hobby.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-3">{hobby.description}</p>
      </CardContent>
    </Card>
  );
}
