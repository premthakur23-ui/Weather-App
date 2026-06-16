  function StatCard({icon,title,data}){
    return (<>
                <div className="shadow-xl flex flex-row items-center justify-evenly p-1 gap-2 w-40 bg-gray-200 rounded-3xl">
              <div className=" p-2 bg-gray-500 rounded-3xl">
                <img src={icon} alt="humidity" className=" h-5 w-5" />
              </div>
              <div className="flex flex-col items-center justify-center">
                <h1 className="font-medium text-gray-400">{title}</h1>
                <div className="font-bold "> {data}</div>
              </div>
            </div>
    
    </>)
  }

  export default StatCard