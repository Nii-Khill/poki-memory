import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {
  const [pokemon, setPokemon] = useState([])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [clicked, setClicked] = useState([])



  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=12")
      .then(response => response.json())
      .then(data => {
        const pok = data.results.map((p, index) => ({
          id: index + 1,
          name: p.name,
          url: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`
        }))
        setPokemon(shuffleArray(pok))
      })
      .catch(err => console.error("Fetch error:", err));
  }, []);


  const shuffleArray = (array) => {
    let newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  };




  const handleClick = (cardId) => {
    if (clicked.includes(cardId)) {

      if (score > highScore) setHighScore(score)
        
        
        setScore(0)
        setClicked([])
      } else {
        setScore(s => s + 1)
        setClicked(p => [...p, cardId])
      }

    setPokemon(p => shuffleArray(p))
  }



  return (
    <>
      <Card
        handleClick={handleClick}
        score={score}
        highScore={highScore}
        setHighScore={setHighScore}
        pokemon={pokemon}
        setPokemon={setPokemon}
      />
    </>
  )
}

export default App
