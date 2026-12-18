import { useRouter } from "next/navigation";
import "./style.css";

export const VideogameCard = (params: {
    titleEn: string,
    titleEs: string,
    platform: string,
    disc: string,
    id: string
}) => {

    const router = useRouter();
    const URL = "/albums/" + params.id.toString();

    return(
        <div className="whole">
            <button
                className="button"
                onClick={()=>{router.push(URL);}}
                aria-label={`${params.titleEn}, ${params.titleEs}, ${params.platform}`}
            >
                <img
                    src={params.disc}
                    width="512"
                    height="512"
                />
                <div className="text">
                    <span><b>{params.titleEn}</b></span>
                    <span><b><i>{params.titleEs}</i></b></span>
                    <span>{params.platform}</span>
                </div>
            </button>
        </div>
    )
}