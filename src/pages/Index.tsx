"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import BirthdayInvitation from "@/components/BirthdayInvitation";
import PhotoCarousel from "@/components/PhotoCarousel";
import EmbeddedGames from "@/components/EmbeddedGames";

const Index = () => {
  const invitationDetails = {
    childName: "João",
    age: 7,
    date: "15 de Setembro de 2024",
    time: "14:00 - 18:00",
    location: "Rua da Alegria, 123 - Cidade Feliz",
    rsvpLink: "https://forms.gle/exampleRSVPform", // Substitua pelo seu link de RSVP real
  };

  const carouselImages = [
    "https://via.placeholder.com/800x450/FFD700/FFFFFF?text=Foto+1",
    "https://via.placeholder.com/800x450/FF6347/FFFFFF?text=Foto+2",
    "https://via.placeholder.com/800x450/6A5ACD/FFFFFF?text=Foto+3",
    "https://via.placeholder.com/800x450/3CB371/FFFFFF?text=Foto+4",
  ];

  const gameDetails = {
    title: "Quebra-Cabeça Divertido!",
    gameUrl: "https://www.minijogos.com.br/jogo/quebra-cabeca-de-carros", // Exemplo de jogo, substitua pelo seu preferido
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <BirthdayInvitation {...invitationDetails} />
        <PhotoCarousel images={carouselImages} />
        <EmbeddedGames {...gameDetails} />
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;