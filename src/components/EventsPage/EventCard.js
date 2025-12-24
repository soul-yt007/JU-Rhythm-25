// components/EventCard.js
"use client";
import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import remarkGfm from 'remark-gfm'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Markdown from 'react-markdown'
import Link from "next/link";

function EventCard({ rzp,event, isReversed }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function removeMarkdown(text) {
    // Remove markdown headers (###, ##, #)
    let result = text.replace(/^(#{1,6})\s+/g, '');
    
    // Remove bold markdown (**text**)
    result = result.replace(/\*\*(.*?)\*\*/g, '$1');
    
    // Remove other markdown symbols like emphasis (*text*), strikethrough (~~text~~), and inline code (`text`)
    result = result.replace(/[\*\_\~\`]/g, '');
    
    return result;
  }

  const content = (
    <>
      <div className="relative text-white aspect-[2/2] max-w-96 w-full overflow-hidden rounded-xl">
        <Image
          src={event.image || "/bg.webp"}
          alt={event.name}
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="text-white space-y-6">
        <h2 className="text-2xl font-bigshoulders font-bold tracking-tight lg:text-3xl">
          {event.name}
        </h2>

        <div className="space-y-4 text-white">
          <p className="text-muted-foreground">
            {removeMarkdown(event.rulemarkdown.slice(0, 100))}...{' '}
            {' '}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
              <DialogTrigger asChild>
                <Button variant="link" className="font-favorit text-white px-0">
                  Read More
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-gray-900 border-black max-h-[85vh] overflow-y-scroll">
                <DialogHeader>
                  <DialogTitle>{event.title}</DialogTitle>
                </DialogHeader>
                <div className="mt-4 space-y-4 text-white bg-">
                    <Markdown remarkPlugins={[[remarkGfm, {singleTilde: false}]]}>{event.rulemarkdown}</Markdown>
                </div>
              </DialogContent>
            </Dialog>
          </p>

          <div className="relative group w-fit">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                          <Link href={rzp}>
              <Button
                variant="secondary"
                size="lg"
                className={
                  "relative px-10 py-6 text-xl font-favorit bg-white text-gray-800 hover:bg-white hover:text-gray-800 rounded-full font-semibold"
                }
              >
                Register Now
              </Button>
              </Link>
            </div>
        </div>
      </div>
    </>
  );

  return (
    <div key={event.name} className="grid md:grid-cols-2 gap-8 items-center">
      {isReversed ? (
        <>
          <div className="md:order-2 flex items-end justify-end">{content.props.children[0]}</div>
          <div className="md:order-1">{content.props.children[1]}</div>
        </>
      ) : content.props.children}
    </div>
  );
}

export default EventCard;
