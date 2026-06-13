'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/layout/hero-section';
import { Footer } from '@/components/layout/footer';
import { CategoryFilter } from '@/components/hobby/category-filter';
import { HobbyGrid } from '@/components/hobby/hobby-grid';
import { hobbies, type CategoryId } from '@/lib/data/hobbies';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');

  const handleBookmarkToggle = (id: string, isBookmarked: boolean) => {
    console.log('Bookmark toggle', id, isBookmarked);
  };

  return (
    <div className="min-h-screen bg-neutral-light text-foreground">
      <HeroSection />

      <main id="hobbies" className="py-16">
        <div className="container mx-auto px-4">
          <section className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                카테고리별 취미 탐색
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                관심 있는 카테고리를 선택하여 다양한 취미를 발견해보세요.
              </p>
            </div>
            <CategoryFilter
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </section>

          <section>
            <HobbyGrid
              hobbies={hobbies}
              selectedCategory={selectedCategory}
              onBookmarkToggle={handleBookmarkToggle}
            />
          </section>
        </div>
      </main>

      <Footer />
      <Toaster />
    </div>
  );
}
