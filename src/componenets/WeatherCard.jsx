function Weathercard({ weather, svg, des }) {
  return (
    <>
      {weather.city && (
        <div className="WEATHER flex gap-4 items-center justify-center flex-col">
           <div className="font-extrabold">{des}</div>
        
          <div className="WEATHER flex md:gap-8 gap-2 md:flex-row justify-center items-center flex-col">
              {svg}

            <div>
              <div className="md:text-7xl text-5xl  font-bold">
                {weather.temp}{"\u00B0"}C
              </div>
              <div className=" md:text-md flex gap-4 justify-center font-bold items-center">
                <div>{weather.city}</div>
               
              </div>
            </div>
           
          </div>
        </div>
      )}
    </>
  );
}

export default Weathercard;
