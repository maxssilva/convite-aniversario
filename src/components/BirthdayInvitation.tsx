"use client";

import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarIcon, MapPinIcon, ClockIcon } from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface BirthdayInvitationProps {
  childName: string;
  age: number;
  date: string;
  time: string;
  location: string;
  rsvpLink: string;
}

const BirthdayInvitation: React.FC<BirthdayInvitationProps> = ({
  childName,
  age,
  date,
  time,
  location,
  rsvpLink,
}) => {
  const handleRsvpClick = () => {
    window.open(rsvpLink, "_blank");
    showSuccess("Obrigado por confirmar! Redirecionando para o RSVP.");
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg rounded-lg overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 text-center">
        <CardTitle className="text-4xl font-extrabold tracking-tight">
          🎉 Aniversário do {childName}! 🎉
        </CardTitle>
        <CardDescription className="text-white text-lg mt-2">
          Venha celebrar os {age} anos de pura alegria!
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 space-y-4 text-gray-800">
        <div className="flex items-center space-x-3">
          <CalendarIcon className="h-6 w-6 text-purple-600" />
          <p className="text-lg font-medium">{date}</p>
        </div>
        <div className="flex items-center space-x-3">
          <ClockIcon className="h-6 w-6 text-pink-600" />
          <p className="text-lg font-medium">{time}</p>
        </div>
        <div className="flex items-center space-x-3">
          <MapPinIcon className="h-6 w-6 text-blue-600" />
          <p className="text-lg font-medium">{location}</p>
        </div>
        <p className="text-md text-gray-700 mt-4">
          Sua presença é o nosso maior presente!
        </p>
      </CardContent>
      <CardFooter className="p-6 bg-gray-50 flex justify-center">
        <Button
          onClick={handleRsvpClick}
          className="w-full py-3 text-lg font-semibold bg-green-500 hover:bg-green-600 text-white transition-colors duration-300"
        >
          Confirmar Presença
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BirthdayInvitation;