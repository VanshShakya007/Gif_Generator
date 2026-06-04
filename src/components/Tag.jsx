import React, { useState } from "react";
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

function Tag() {
    const [tag, setTag] = useState('car');
    const { gif, loading, fetchData } = useGif();

    function clickHandler() {
        fetchData(tag);
    }

    function changeHandler(event) {
        setTag(event.target.value);
    }

    return (
        <div className="w-1/2 min-h-[450px] bg-blue-500 mx-auto rounded-lg flex flex-col justify-between items-center mt-8 p-4 shadow-lg">
            <h1 className="text-center font-bold text-2xl py-3 text-white">
                <u>RANDOM {tag.toUpperCase()} GIF</u>
            </h1>

            {loading ? (
                <div className="flex-grow flex flex-col items-center justify-center text-white font-medium opacity-80 h-[200px] gap-2">
                    <span>Loading GIF...</span>
                    <Spinner />
                </div>
            ) : gif ? (
                <div className="flex-grow flex items-center justify-center max-h-[320px] overflow-hidden rounded-md my-2">
                    <img
                        src={gif}
                        alt="Random Generated GIF"
                        className="max-w-full max-h-[300px] object-contain rounded-md"
                    />
                </div>
            ) : (
                <div className="text-white">No GIF found</div>
            )}

            <input
                className="font-bold w-full bg-[#c7f3da] p-3 mt-5 rounded-md text-center"
                placeholder="type your text"
                onChange={changeHandler}
                value={tag}
            />

            <button
                className="font-bold w-full bg-[#c7f3da] text-emerald-800 rounded-md p-3 transition-all duration-200 hover:bg-emerald-100 active:scale-[0.98] mt-4 cursor-pointer"
                onClick={clickHandler}
                disabled={loading}
            >
                {loading ? "LOADING..." : "GENERATE"}
            </button>
        </div>
    );
}

export default Tag;