
const Card = ({handleClick, pokemon, score, highScore}) => {
   
    return (
        <>
            <div className="card-container">
                <div className="card-header">
                    <h1 className="card-heading">Pokemon Memory Game</h1>
                    <p>Get points by clicking on image but don't click any more than once.</p>
                </div>
                <div className="card-score">
                    <p>Score:{score}</p>
                    <p>Best: {highScore}</p>
                </div>
                <div className="card-grid">
                    {pokemon.map((alb) => (
                        <div className="card-container-information" key={alb.id} onClick={() => handleClick(alb.id)}>
                            <img src={alb.url} alt={alb.name} />
                            <p>{alb.name}</p>
                        </div>
                    ))}

                </div>
            </div>
        </>
    )
}

export default Card