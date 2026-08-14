import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Row from '../components/Row';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Banner />
      <Row title="NETFLIX ORIGINALS" query="netflix" isLargeRow />
      <Row title="Trending Now" query="trending" />
      <Row title="Top Rated" query="top" />
      <Row title="Action Movies" query="action" />
      <Row title="Comedy Movies" query="comedy" />
      <Row title="Horror Movies" query="horror" />
      <Row title="Romance Movies" query="romance" />
      <Row title="Documentaries" query="documentary" />
    </main>
  );
}
