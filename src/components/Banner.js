'use client';
import React, { useState, useEffect } from 'react';
import { fetchShows } from '../lib/api';

function Banner() {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const shows = await fetchShows('netflix');
      // Set a random show
      setMovie(shows[Math.floor(Math.random() * shows.length - 1)]);
    }
    fetchData();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + '...' : str;
  }

  // Remove HTML tags from TVMaze summary
  const cleanSummary = movie?.summary?.replace(/<[^>]*>?/gm, '');

  return (
    <header
      className="banner"
      style={{
        backgroundSize: 'cover',
        backgroundImage: `url("${movie?.image?.original || movie?.image?.medium || 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=2938&auto=format&fit=crop'}")`,
        backgroundPosition: 'center center',
      }}
    >
      <div className="banner__contents">
        <h1 className="banner__title">
          {movie?.name || movie?.original_name || 'Loading...'}
        </h1>
        <div className="banner__buttons">
          <button className="banner__button">Play</button>
          <button className="banner__button">My List</button>
        </div>
        <h1 className="banner__description">
          {truncate(cleanSummary, 150)}
        </h1>
      </div>

      <div className="banner--fadeBottom" />
    </header>
  );
}

export default Banner;
