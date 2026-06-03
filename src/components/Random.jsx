    import React, { useEffect, useState } from "react";
    import axios from 'axios';

    const API_KEY = "w2eAJLvYPzWB9IvVnztAYD1hp1uI5DMT";

    function Random() {
        const [gif, setGif] = useState(null);

        async function fetchData() {
            try {
                const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
                const { data } = await axios.get(url);
                const imageSource = data.data.images.downsized_large.url;
                setGif(imageSource);
            } catch (error) {
                console.error("Error fetching data from Giphy API:", error.response?.status || error.message);
            }
        }

        useEffect(() => {
            fetchData();
        }, []);

        function clickHandler() {
            fetchData();
        }

        return (
            <div className="w-1/2 min-h-[450px] bg-[#2ecc71] mx-auto rounded-lg flex flex-col justify-between items-center mt-8 p-4 shadow-lg">
                <h1 className="text-center font-bold text-2xl py-3 text-white">
                    <u>A RANDOM GIF</u>
                </h1>

                {gif ? (
                    <div className="flex-grow flex items-center justify-center max-h-[320px] overflow-hidden rounded-md my-2">
                        <img 
                            src={gif} 
                            alt="Random Generated GIF" 
                            className="max-w-full max-h-[300px] object-contain rounded-md"
                        />
                    </div>
                ) : (
                    <div className="flex-grow flex items-center justify-center text-white font-medium opacity-80 h-[200px]">
                        Loading GIF...
                    </div>
                )}

                <button
                    className="font-bold w-full bg-[#c7f3da] text-emerald-800 rounded-md p-3 transition-all duration-200 hover:bg-emerald-100 active:scale-[0.98] mt-4"
                    onClick={clickHandler}
                >
                    GENERATE
                </button>
            </div>
        );
    }

    export default Random;