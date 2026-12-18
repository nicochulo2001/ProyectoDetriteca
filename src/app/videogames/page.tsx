"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getVideogames } from "@/lib/api";
import { VideogamePreview } from "@/context/MusicContext";
import { VideogameCard } from "@/components/VideogameCard";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompactDisc } from "@fortawesome/free-solid-svg-icons";

const Home = () => {
  const router = useRouter();

  const [videogames, setVideogames] = useState<VideogamePreview[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>("");
  const [finalSearch, setFinalSearch] = useState<string>("");
  const [cooldown, setCooldown] = useState(false);

  const fetchVideogames = async (search: string) => {
    setLoading(true);
    setError(null);

    getVideogames(search)
        .then((games) => setVideogames(games))
        .catch((error) => {
            setError(`Error al obtener los datos: ${error}`);
        })
        .finally(() => {
            setLoading(false);
        });
  };

  useEffect(() => {
    fetchVideogames(finalSearch);
  }, [finalSearch]);

  return (
    <div className="container">
      <div className="upperbanner">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        <button
          disabled={cooldown}
          onClick={() => {
            if (cooldown) return;

            setCooldown(true);

            setTimeout(() => {
              setCooldown(false);
            }, 3000);

            setFinalSearch(search);
          }}
        >
          Search
        </button>
        <h1>
          Proyecto Detriteca
        </h1>
        <button className="mainbutton" onClick={()=>{router.push("/");}}>
          <FontAwesomeIcon icon={faCompactDisc} />
          Main Menu
        </button>
      </div>
      {loading && <h2>Loading...</h2>}
      {error && <h3>Error: {error}</h3>}
      {!loading && videogames.length > 0 ? (
        <div className="videogame-grid">
        {videogames.map((e) => (
            <VideogameCard
                titleEn={e.title.en}
                titleEs={e.title.es}
                platform={e.platform}
                disc={e.disc}
                id={e._id}
                key={e._id}
            />
        ))}
        </div>
      ) : (
          !loading && <h3>No videogames found</h3>
      )}
    </div>
  );
}

export default Home;