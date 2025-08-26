import React, { useEffect, useState } from "react";
import { baseUrl } from "../utils/constants.jsx";

const StarWars = () => {
    const [crawl, setCrawl] = useState("Loading...");
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`${baseUrl}/v1/films`)
            .then((res) => {
                if (!res.ok) throw new Error("HTTP error " + res.status);
                return res.json();
            })
            .then((data) => {
                if (data.length === 0) {
                    setCrawl("No films found.");
                    return;
                }
                const randomFilm = data[Math.floor(Math.random() * data.length)];
                setCrawl(randomFilm.opening_crawl);
            })
            .catch((err) => setError(err.message));
    }, []);

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="container mt-5">
            <h1>Star Wars</h1>
            <p className="farGalaxy">{crawl}</p>
        </div>
    );
};

export default StarWars;
