"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface EmbeddedGamesProps {
  gameUrl: string;
  title: string;
}

const EmbeddedGames: React.FC<EmbeddedGamesProps> = ({ gameUrl, title }) => {
  return (
    <Card className="w-full max-w-2xl mx-auto mt-8 shadow-lg rounded-lg overflow-hidden">
      <CardHeader className="bg-blue-600 text-white p-4 text-center">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative w-full" style={{ paddingTop: "56.25%" }}> {/* 16:9 Aspect Ratio */}
          <iframe
            src={gameUrl}
            title={title}
            className="absolute top-0 left-0 w-full h-full border-0"
            allowFullScreen
          ></iframe>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmbeddedGames;