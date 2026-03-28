import React, { use } from 'react';
import AvailablePlayers from '../../AvailablePlayers/AvailablePlayers';

const Players = ({ playersPromise }) => {
    console.log(playersPromise);

    const players= use(playersPromise);
    console.log(players);
    return (
        <div className='container mx-auto gap-4 my-8'>

            <div className='flex justify-between gap-4 items-center mb-5'>
                <h1 className='font-bold text-3xl'>Available Players</h1>

                <div>
                    <button className='btn bg-yellow-300 rounded-r-none rounded-l-xl'>Available</button>
                    <button className='btn  rounded-r-xl rounded-l-none'>Selected</button>
                </div>
            </div>

            <AvailablePlayers players={players} />
            
        </div>
    );
};

export default Players;