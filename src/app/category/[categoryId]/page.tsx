'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { HobbyGrid } from '@/components/hobby/hobby-grid';
import { CategoryFilter } from '@/components/hobby/category-filter';
import { getHobbiesByCategory, isHobbyCategory, type CategoryId, type HobbyCategory } from '@/lib/data/hobbies';
import { Toaster } from '@/components/ui/toaster';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const categoryInfo: Record<HobbyCategory, { name: string; description: string; icon: string; color: string; bgGradient: string }> = {
  sports: {
    name: '운동형',
    description: '체력을 기르고 건강을 유지하는 활동적인 취미들',
    icon: '🏃‍♂️',
    color: 'bg-primary',
    bgGradient: 'from-red-50 to-orange-50',
  },
  intellectual: {
    name: '지능형',
    description: '두뇌를 자극하고 지식을 쌓는 지적 취미들',
    icon: '🧠',
    color: 'bg-secondary',
    bgGradient: 'from-teal-50 to-cyan-50',
  },
  art: {
    name: '예술형',
    description: '창의성을 발휘하고 아름다움을 창조하는 예술적 취미들',
    icon: '🎨',
    color: 'bg-accent',
    bgGradient: 'from-yellow-50 to-orange-50',
  },
};

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const categoryParam = params.categoryId as string;

  if (!isHobbyCategory(categoryParam)) {
    return (
      <div className="min-h-screen bg-neutral-light">
        <div className="pt-20 pb-8">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold text-neutral-dark mb-4">
              카테고리를 찾을 수 없습니다
            </h1>
            <Link href="/">
              <Button>홈으로 돌아가기</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const category: HobbyCategory = categoryParam;
  const categoryHobbies = getHobbiesByCategory(category);

  const handleBookmarkToggle = (id: string, isBookmarked: boolean) => {
    console.log('Bookmark toggle', id, isBookmarked);
  };

  const handleCategoryChange = (newCategory: CategoryId) => {
    if (newCategory === 'all') {
      router.push('/');
      return;
    }

    router.push(`/category/${newCategory}`);
  };

  const info = categoryInfo[category];

  const heroVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="min-h-screen bg-neutral-light">
      <section className={`bg-gradient-to-br ${info.bgGradient} py-16 md:py-24`}>
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="mb-6" variants={itemVariants}>
              <Link href="/">
                <Button variant="ghost" className="mb-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  홈으로 돌아가기
                </Button>
              </Link>
            </motion.div>

            <motion.div className="mb-6" variants={itemVariants}>
              <div className="text-6xl mb-4">{info.icon}</div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-neutral-dark">
                {info.name} 취미
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                {info.description}
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto mt-8"
              variants={itemVariants}
            >
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {categoryHobbies.length}
                  </div>
                  <div className="text-sm text-gray-600">총 취미</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-secondary mb-1">
                    인기
                  </div>
                  <div className="text-sm text-gray-600">카테고리</div>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-accent mb-1">
                    다양
                  </div>
                  <div className="text-sm text-gray-600">활동</div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <main className="py-16">
        <div className="container mx-auto px-4">
          <section className="mb-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-dark mb-4">
                {info.name} 취미 탐색
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {info.name} 카테고리의 다양한 취미들을 발견해보세요
              </p>
            </div>
            <CategoryFilter
              selectedCategory={category}
              onCategoryChange={handleCategoryChange}
            />
          </section>

          <section>
            {categoryHobbies.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-500 mb-4">
                  <svg
                    className="mx-auto h-12 w-12"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-neutral-dark mb-2">
                  해당 카테고리의 취미가 없습니다
                </h3>
                <p className="text-gray-500 mb-4">
                  다른 카테고리를 선택해보세요.
                </p>
                <Link href="/">
                  <Button variant="outline">전체 취미 보기</Button>
                </Link>
              </div>
            ) : (
              <HobbyGrid
                hobbies={categoryHobbies}
                selectedCategory={category}
                onBookmarkToggle={handleBookmarkToggle}
              />
            )}
          </section>

          <section className="mt-16">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-dark mb-4">
                {info.name} 취미 추천
              </h2>
              <p className="text-gray-600">
                이 카테고리에서 가장 인기 있는 취미들을 확인해보세요
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryHobbies.slice(0, 3).map((hobby) => (
                <Card key={hobby.id} className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={hobby.thumbnail}
                      alt={hobby.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    <div className="absolute top-3 left-3 z-10">
                      
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${
                        category === 'art'
                        ? 'bg-accent text-black'
                        : category === 'sports'
                        ? 'bg-primary text-white'
                        : 'bg-secondary text-white' 
                        }`}
                        >
                          
                       추천

                      </span>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-lg font-semibold text-neutral-dark mb-2">
                      {hobby.name}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {hobby.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Toaster />
    </div>
  );
}
