import React, { useEffect, useState } from "react";

const fetchMovies = async () => {
  return await fetch(
    "https://imdb236.p.rapidapi.com/api/imdb/cast/nm0000190/titles",
    {
      headers: {
        "x-rapidapi-key": "c6bedc203fmsh30585e3a911485dp19da25jsn27014b1d04c3",
        "x-rapidapi-host": "imdb236.p.rapidapi.com",
      },
    }
  ).then(async (data) => {
    console.log(data);
    if (data.ok) {
      const jsonData = await data.json();
      console.log(jsonData);
      return jsonData;
    }
  });
};

const Movies = () => {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    fetchMovies().then((m) => setMovies(m));
  }, []);

  return (
    <div>
      <h1>Total movies {movies.length}</h1>
      {movies.map((data, index) => {
        return (
          <div key={index}>
            <img src={data.primaryImage}></img>
            <h1>{data.primaryTitle}</h1>
            <h2>{data.type}</h2>
          </div>
        );
      })}
    </div>
  );
};

export default Movies;
