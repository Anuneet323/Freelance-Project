import React from "react";
import { dataService } from "@/lib/dataService";
import Header from "@/components/Header";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await dataService.getSettings();

  return (
    <SmoothScrollProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <Header settings={JSON.parse(JSON.stringify(settings))} />
        <main className="flex-1">{children}</main>
      </div>
    </SmoothScrollProvider>
  );
}
