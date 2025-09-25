import React, { use } from "react";

import userImg from "../../assets/user-1.png"
import vactorImg from "../../assets/Vector.png"

const AbailablePlayers = ({ fetchPromise }) => {
  const playersData = use(fetchPromise);
  console.log(playersData);

  return (
    <div className="max-w-[1600px] mx-auto mt-10 grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-y-11 lg:grid-cols-3 lg:gap-y-15 justify-items-center">


        {
            playersData.map(player => <div className="card w-96 shadow-sm p-4 bg-white">
        <figure>
          <img className="w-full h-[300px] object-contain"
            src={player.playerImage}
            alt="Shoes"
          />
        </figure>
        <div className="mt-4 bg-white">
            <div className="flex">
                <img className="h-[25px] w-[25px]" src={userImg} alt="" />
                <h2 className="card-title ml-4 font-bold text-[1.25rem]">{player.playerName}</h2>
            </div>
            <div className="flex justify-between items-center  border-b-2 border-gray-300 pb-3">
                <div className="flex justify-center items-center">
                <img className="" src={vactorImg} alt="" />
                <p className="ml-2 text-[#13131380]">{player.playerCountry}</p>
            </div>
            <div>
                <p className="bg-[#1313130d] w-[130px] text-center py-2 rounded-lg">{player.playRole}</p>
            </div>
            </div>

            <div className="mt-4">
                <span className="font-bold">Rating : </span>
                <span className="font-bold"> {player.rating}</span>
            </div>

            <div className="mt-4 flex justify-between items-center">
                <h4 className="font-bold">{player.battingStyle}</h4>
                <h4>{player.bowlingStyle}</h4>
            </div>

          <div className="flex justify-between items-center mt-5">
            <h4 className="font-bold">Price: {player.price}</h4>
            <button className="btn border-1 border-gray-300 bg-white text-black">Choose Player</button>
          </div>
        </div>
      </div>
      )
        }

    </div>
  );
};

export default AbailablePlayers;
