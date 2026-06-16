import { easeIn, motion, spring } from "motion/react";

function SearchBar({city,setCity,handleSearch}){
    return(
         <motion.div
            animate={{ x: [300, 0, 0] }}
            transition={{ duration: 3, ease: easeIn }}
            className="SEARCHBAR relative flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 3 20 20"
              strokeWidth={1.5}
              stroke="currentColor"
              className=" size-6 absolute pl-1 text-gray-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
              />
            </svg>
            <input
              className="INPUT flex items-center shadow shadow-gray-300 w-full h-full
              md:w-80 text-xl border-2 pl-8 border-gray-300 rounded-md bg-gray-100 "
                onKeyDown={(e)=>{
                  if(e.key==="Enter"){
                    handleSearch(city)
                  }
                }}

              type="text"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: spring, stiffness: 300 }}
              className=" p-2 flex items-center bg-blue-700 rounded-lg"
              onClick={()=>handleSearch(city)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 22 22"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </motion.button>
          </motion.div>
    )
}


export default SearchBar