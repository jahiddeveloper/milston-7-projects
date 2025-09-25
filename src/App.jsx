import { Suspense } from 'react';
import './App.css';
import AbailablePlayers from './components/AbailablePlayers/AbailablePlayers';
import HeroSection from './components/HeroSection/HeroSection';
import Navbar from './components/Navbar/Navbar';
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers';

const fetchPlayers = async () => {
const res = await fetch("./players.json");
  return res.json();
  }

function App() {

  const fetchPromise = fetchPlayers();

  return (
    <>
      
      <Navbar></Navbar>

      <HeroSection></HeroSection>

    <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
      <AbailablePlayers fetchPromise = {fetchPromise}></AbailablePlayers>
    </Suspense>

    <SelectedPlayers></SelectedPlayers>
    </>
  )
}

export default App
