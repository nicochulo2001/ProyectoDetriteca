"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompactDisc, faStar, faFilm, faGamepad, faHeadphones, faMusic } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";



export default function Home() {

  const router = useRouter();

  return (
    <div className="main">
      <h1>
        Proyecto Detriteca
      </h1>
      <button className="mainbutton">
        <FontAwesomeIcon icon={faMusic} />
        Albums
      </button>
      <button className="mainbutton">
        <FontAwesomeIcon icon={faFilm} /> 
        Movies
      </button>
      <button className="mainbutton" onClick={()=>{router.push("/videogames");}}>
        <FontAwesomeIcon icon={faGamepad} /> 
        Videogames
      </button>
    </div>
  );
}
