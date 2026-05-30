import React from "react";
import { IGame } from "./GameList";
import { useState } from "react";
import { Input } from "../UI/input/Input";
import { Button } from "../UI/button/Button";
interface GameFormProps {
  create: (newGame: IGame) => void;
}

export const GameForm = ({ create }: GameFormProps) => {
  const [newGame, setNewGame] = useState({
    id: "",
    title: "",
    genre: "",
  });

  const handleCreateGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGame.title || !newGame.genre) return;
    const readyGame: IGame = {
      ...newGame,
      id: String(Date.now()),
    };
    create(readyGame);
    setNewGame({
      id: "",
      title: "",
      genre: "",
    });
  };
  return (
    <form onSubmit={handleCreateGame}>
      <Input
        type="text"
        value={newGame.title}
        onChange={(value) => setNewGame({ ...newGame, title: value })}
      />
      <Input
        type="text"
        value={newGame.genre}
        onChange={(value) => setNewGame({ ...newGame, genre: value })}
      />
      <Button onClick={handleCreateGame}>Создать</Button>
    </form>
  );
};
