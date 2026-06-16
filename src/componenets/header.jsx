import { easeIn, motion} from "motion/react";

function Header(){
    return(
         <motion.header
            animate={{ x: [-200, 0, 0] }}
            transition={{ duration: 3, ease: easeIn }}
            className="flex gap-2 flex-col items-center justify-center"
          >
            <div className=" TITLE md:text-4xl font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-600">
              <h1>Weather App</h1>
            </div>
            <div className="text-xs text-gray-400">
              <b>Get real-time weather updates</b>
            </div>
            <div className=" rounded-md h-1 w-8 bg-gradient-to-r from-blue-700 to-blue-500"></div>
          </motion.header>
    )
}

export default Header;