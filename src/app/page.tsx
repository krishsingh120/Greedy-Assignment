"use client";

import { useCallback, useState } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { DestinationsAndWhy } from "@/components/homepage/DestinationsAndWhy";
import { ExperiencesAndLearn } from "@/components/homepage/ExperiencesAndLearn";
import { FinaleAndFooter } from "@/components/homepage/FinaleAndFooter";
import { HeroSection } from "@/components/homepage/HeroSection";
import { MemoriesAndBlog } from "@/components/homepage/MemoriesAndBlog";
import type { SkydivingPackage } from "@/data/packages";

export default function HomePage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const openChat = useCallback((prompt?: string) => {
    setChatOpen(true);
    if (prompt) {
      setPendingPrompt(prompt);
    }
  }, []);

  const pickDestination = useCallback(
    (destinationName: string, comingSoon: boolean) => {
      if (comingSoon) {
        openChat(`Are there any skydiving packages currently listed for ${destinationName}?`);
      } else {
        openChat(`Show me skydiving packages and details for ${destinationName}.`);
      }
    },
    [openChat]
  );

  const pickPackage = useCallback(
    (pkg: SkydivingPackage) => {
      openChat(
        `Show me the ${pkg.title} package card (${pkg.id}) with prices, inclusions, and let me book or view media.`
      );
    },
    [openChat]
  );

  return (
    <>
      <HeroSection onOpenChat={openChat} />
      <main id="main">
        <DestinationsAndWhy onSelectDestination={pickDestination} />
        <ExperiencesAndLearn onSelectPackage={pickPackage} />
        <MemoriesAndBlog onOpenChat={openChat} />
        <FinaleAndFooter onOpenChat={openChat} />
      </main>
      <ChatWidget
        open={chatOpen}
        onOpenChange={setChatOpen}
        pendingPrompt={pendingPrompt}
        onClearPrompt={() => setPendingPrompt(null)}
      />
    </>
  );
}
