import React, { useState } from "react";
import { Button } from "../UI/button/Button";
export interface IGame {
  id: string;
  title: string;
  genre: string;
}
export interface GameListProps {
  movies: IGame[];
  remove: (id: string) => void;
}

export const GameList = ({ movies, remove }: GameListProps) => {
  const [deleteCard, setDeleteCard] = useState<string | null>(null);
  const handleSpalse = (id: string) => {
    setDeleteCard(id); // 1. Сразу включаем анимацию для этого ID

    // 2. Запускаем таймаут на ожидание
    setTimeout(() => {
      remove(id); // Удаляем игру из App.tsx через 400мс
      setDeleteCard(null); // Сбрасываем стейт обратно в null
    }, 400);
  };
  return (
    <div className="game-list-container">
      {movies.map((item) => (
        <div
          key={item.id}
          className={`game-item ${deleteCard === item.id ? "deleting" : ""}`}
        >
          <div className="game-info">
            <span className="game-title">{item.title}</span>
            <span className="game-genre">Жанр: {item.genre}</span>
          </div>

          {/* Кнопке дали класс "delete-btn" */}
          <Button className="delete-btn" onClick={() => handleSpalse(item.id)}>
            Удалить
          </Button>
        </div>
      ))}
    </div>
  );
};
