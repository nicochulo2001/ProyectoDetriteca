import { AlbumDetailVector, AlbumPreview } from "@/context/MusicContext";

export const getVideogames = async (search = "") => {
    const response = await fetch(`/api/videogames?search=${encodeURIComponent(search)}`);

    if (!response.ok) {
        throw new Error("Failed to fetch videogames");
    }

    return await response.json();
};