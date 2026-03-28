import  { use,useState } from 'react';
import AvailablePlayers from '../../AvailablePlayers/AvailablePlayers';
import SelectedPlayer from '../../SelectedPlayer/SelectedPlayer';


const Players = ({ playersPromise }) => {
    console.log(playersPromise);

    const players= use(playersPromise);
    console.log(players);

    const[selectedType, setSelectedType] = useState("available");


    return (
        <div className='container mx-auto gap-4 my-8'>

            <div className='flex justify-between gap-4 items-center mb-5'>
               {selectedType === "available" ? <h1 className='font-bold text-3xl'>Available Players</h1> : <h1 className='font-bold text-3xl'>Selected Players</h1>}

                <div>
                    <button onClick={() => setSelectedType("available")} className={`btn ${selectedType==="available" ? "bg-yellow-300" : ""} rounded-r-none rounded-l-xl`}>Available</button>

                    <button onClick={() => setSelectedType("selected")} className={`btn ${selectedType==="selected" ? "bg-yellow-300" : ""} rounded-r-xl rounded-l-none`}>Selected (0)</button>
                </div>
            </div>
{selectedType === "available" ? <AvailablePlayers players={players} /> : <SelectedPlayer/>}
            
        </div>
    );
};

export default Players;