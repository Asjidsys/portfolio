
"use client";

import * as React from 'react';
import Image from 'next/image';
import type { Project } from '@/data/constants';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel-client";

export function ProjectCarousel({ project }: { project: Project }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const hasMultipleImages = project.images && project.images.length > 1;

  if (!project.images || project.images.length === 0) {
    return (
      <div className="relative w-full aspect-video rounded-md overflow-hidden mb-8 shadow-lg bg-muted max-w-2xl mx-auto flex items-center justify-center">
        <p className="text-muted-foreground">No images available for this project.</p>
      </div>
    );
  }

  return (
    <div className="mb-4 shadow-lg rounded-md overflow-hidden max-w-4xl mx-auto">
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{
          loop: hasMultipleImages,
        }}
      >
        <CarouselContent>
          {project.images.map((image, index) => (
            <CarouselItem key={image.id}>
              <div className="relative w-full aspect-video bg-muted/30 rounded-md">
                <Image
                  src={image.url}
                  alt={`${project.title} - Image ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 80vw, 60vw"
                  className="object-contain rounded-md"
                  data-ai-hint={image.hint || 'project image detail'}
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {hasMultipleImages && (
          <>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/70 hover:bg-background text-foreground" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/70 hover:bg-background text-foreground" />
          </>
        )}
      </Carousel>
      {hasMultipleImages && (
        <div className="text-center mt-3 text-sm text-muted-foreground">
          Image {current} of {count}
        </div>
      )}
    </div>
  );
}
