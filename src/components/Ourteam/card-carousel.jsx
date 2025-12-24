"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

const cards = [
  { id: 1, title: "Card 1", content: "Content for card 1" },
  { id: 2, title: "Card 2", content: "Content for card 2" },
  { id: 3, title: "Card 3", content: "Content for card 3" },
  { id: 4, title: "Card 4", content: "Content for card 4" },
  { id: 5, title: "Card 5", content: "Content for card 5" },
  { id: 6, title: "Card 6", content: "Content for card 6" },
]

export function CardCarousel() {
  return (
    (<Carousel className="w-full max-w-5xl mx-auto">
      <CarouselContent>
        <CarouselItem>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {cards.map((card) => (
              <Card key={card.id}>
                <CardContent className="flex aspect-square items-center justify-center p-6">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">{card.title}</h3>
                    <p className="mt-2 text-sm">{card.content}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>)
  );
}

