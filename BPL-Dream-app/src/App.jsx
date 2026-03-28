
import './App.css'
import Navbar from './component/navbar/Navbar'
import Banner from './component/homepage/banner/Banner'
import Players from './component/homepage/players/Players';
import { Suspense } from 'react';


const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {

  const playersPromise = fetchPlayer();

  return (
    <>
      <Navbar />
      <Banner />

      <Suspense fallback={<span className="loading loading-spinner text-info"></span>}>
      <Players playersPromise={playersPromise} />
      </Suspense>
    </>
  )
}

export default App
