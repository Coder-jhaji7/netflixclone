const BASE_URL = 'https://api.tvmaze.com';

export const fetchShows = async (query) => {
  const res = await fetch(`${BASE_URL}/search/shows?q=${query}`);
  const data = await res.json();
  return data.map((item) => item.show);
};

export const fetchSchedule = async () => {
  const res = await fetch(`${BASE_URL}/schedule`);
  const data = await res.json();
  return data.map((item) => item.show);
};

export const fetchShowDetails = async (id) => {
  const res = await fetch(`${BASE_URL}/shows/${id}?embed=cast`);
  return res.json();
};
