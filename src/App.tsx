import React, { useEffect, useState } from "react";
import { GameList } from "./component/GameList";
import { IGame } from "./component/GameList";
// @ts-ignore
import "./App.css";
import { GameForm } from "./component/GameForm";
import { Select } from "./UI/select/select";
import { Input } from "./UI/input/Input";
import { LoginForm } from "./component/LoginForm/LoginForm";

function App() {
  // ВОТ ОН, ВОЗВРАЩАЕМ НА МЕСТО:
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [movies, setMovies] = useState<IGame[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortType, setSortType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<string | null>(null);

  const removeGame = async (id: string) => {
    await fetch(`http://localhost:3001/games/${id}`, {
      method: "DELETE",
    });
    setMovies(movies.filter((game) => game.id !== id));
  };

  const createGame = async (newGame: IGame) => {
    await fetch("http://localhost:3001/games", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newGame),
    });
    setMovies([...movies, newGame]);
  };

  const handleSortMothod = (sortType: "title" | "genre") => {
    const moviesCopy = structuredClone(movies);
    return moviesCopy.sort((a, b) =>
      a[sortType].toLowerCase().localeCompare(b[sortType].toLowerCase()),
    );
  };

  const sortedMovies = sortType
    ? handleSortMothod(sortType as "title" | "genre")
    : movies;

  const filterGame = sortedMovies.filter((game) =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  useEffect(() => {
    if (!user) return;

    const fetchGame = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`http://localhost:3001/games`);
        const data = await res.json();
        setTimeout(() => {
          setMovies(data);
          setIsLoading(false);
        }, 1000);
      } catch (err) {
        setIsLoading(false);
      }
    };
    fetchGame();
  }, [user]);

  return (
    <div className="App">
      {user === null ? (
        // Передаем функцию переключения в форму
        <LoginForm onLogin={setUser} />
      ) : (
        <>
          {isLoading ? (
            <div className="cyber-loader">
              <div className="cyber-spinner"></div>
              <div className="cyber-text">CONNECTING TO NET...</div>
            </div>
          ) : (
            <>
              <div
                style={{
                  color: "#00f0ff",
                  textAlign: "right",
                  padding: "10px",
                  fontFamily: "monospace",
                }}
              >
                WELCOME, USER:{" "}
                <span style={{ color: "#ff0055" }}>{user.toUpperCase()}</span>
              </div>
              <Input
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Поиск игры..."
              />
              <GameForm create={createGame} />
              <div className="cyber-select-wrapper">
                <Select value={sortType} onChange={setSortType} />
              </div>
              <GameList remove={removeGame} movies={filterGame} />
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;
