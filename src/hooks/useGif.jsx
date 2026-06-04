import React, { useState, useEffect } from "react";
import axios from "axios";

const API_KEY = "w2eAJLvYPzWB9IvVnztAYD1hp1uI5DMT";

function useGif() {
    const [gif, setGif] = useState(null);
    const [loading, setLoading] = useState(false);

    async function fetchData(tag) {
        setLoading(true);
        try {
            const url = tag
                ? `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`
                : `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
            const { data } = await axios.get(url);
            const imageSource = data.data.images.downsized_large.url;
            setGif(imageSource);
        } catch (error) {
            console.error("Error fetching data from Giphy API:", error.response?.status || error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return { gif, loading, fetchData };
}

export default useGif;