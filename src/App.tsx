import { useEffect, useState } from "react";
import starImg from "./assets/star.png"
import { useDice } from "./store/dice";

const TEAMS = [
  {
    teamId: "861f82f7-3721-40f0-89ae-1eb343cf8e9f",
    name: "GREEN",
    present: 4,
    winner: 0,
  },
  {
    teamId: "53ca8333-3397-43a6-90b9-c7f8f41a6b54",
    name: "YELLOW",
    present: 4,
    winner: 0,
  },
  {
    teamId: "e5242425-70f9-468c-9a58-84d62904547c",
    name: "BLUE",
    present: 4,
    winner: 0,
  },
  {
    teamId: "2f8243e6-8566-41ee-94dc-9ba8b212f5e5",
    name: "RED",
    present: 4,
    winner: 0,
  },
]




function App() {
  const { dice, rollDice } = useDice();

  const [selectedTeam, setSelectedTeam] = useState(TEAMS[0])

  const [cursor, setCursor] = useState();

  useEffect(() => {
    setCursor()
  }, [])

  return (
    <main>
      <article>
        <section className='w-full h-[100px] bg-white'>
          <button type="button" className="px-[20px] py-[5px] rounded-lg bg-pink-500 font-bold cursor-pointer" onClick={rollDice}>{dice}</button>
        </section>

        <section className='flex justify-center items-center'>
          <div className='size-[180px] bg-green-600 flex justify-center items-center'>
            <div className='size-[75%] bg-white grid grid-cols-2 grid-rows-2 justify-center place-items-center rounded-4xl'>
              <div className='rounded-full bg-green-600 size-10'>
              </div>
              <div className='rounded-full bg-green-600 size-10'>
              </div>
              <div className='rounded-full bg-green-600 size-10'>
              </div>
              <div className='rounded-full bg-green-600 size-10'>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 grid-rows-6">
            <>
              <Box></Box>
              <Box></Box>
              <Box></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box ><img src={starImg} alt="star" className="" /></Box>
            </>
            <>
              <Box><img src={starImg} alt="star" className="star" /></Box>
              <Box ></Box>
              <Box></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box></Box>
            </>
          </div>
          <div className='size-[180px] bg-yellow-300 flex justify-center items-center'>
            <div className='size-[75%] bg-white grid grid-cols-2 grid-rows-2 justify-center place-items-center rounded-4xl'>
              <div className='rounded-full bg-yellow-300 size-10'>
              </div>
              <div className='rounded-full bg-yellow-300 size-10'>
              </div>
              <div className='rounded-full bg-yellow-300 size-10'>
              </div>
              <div className='rounded-full bg-yellow-300 size-10'>
              </div>
            </div>
          </div>
        </section>

        {/*  */}
        <section>
          <div className='flex justify-center items-center'>

            <div className="grid grid-cols-6 grid-rows-3">
              <>
                <Box></Box>
                <Box><img src={starImg} alt="star" /></Box>
                <Box></Box>
                <Box></Box>
                <Box ></Box>
                <Box ></Box>
              </>
              <>
                <Box></Box>
                <Box ></Box>
                <Box></Box>
                <Box></Box>
                <Box ></Box>
                <Box></Box>
              </>
              <>
                <Box></Box>
                <Box ></Box>
                <Box><img src={starImg} alt="star" /></Box>
                <Box></Box>
                <Box ></Box>
                <Box></Box>
              </>
            </div>

            <div className='size-[90px] overflow-hidden bg-purple-500'>
            </div>
            <div className="grid grid-cols-6 grid-rows-3">
              <>
                <Box></Box>
                <Box></Box>
                <Box></Box>
                <Box><img src={starImg} alt="star" /></Box>
                <Box ></Box>
                <Box ></Box>
              </>
              <>
                <Box></Box>
                <Box ></Box>
                <Box></Box>
                <Box></Box>
                <Box ></Box>
                <Box></Box>
              </>
              <>
                <Box></Box>
                <Box ></Box>
                <Box></Box>
                <Box></Box>
                <Box ><img src={starImg} alt="star" /></Box>
                <Box></Box>
              </>
            </div>

          </div>
        </section>

        {/*  */}
        <section className='flex justify-center items-center'>
          <div className='size-[180px] bg-red-600 flex justify-center items-center'>
            <div className='size-[75%] bg-white grid grid-cols-2 grid-rows-2 justify-center place-items-center rounded-4xl'>
              <div className='rounded-full bg-red-600 size-10'>
              </div>
              <div className='rounded-full bg-red-600 size-10'>
              </div>
              <div className='rounded-full bg-red-600 size-10'>
              </div>
              <div className='rounded-full bg-red-600 size-10'>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 grid-rows-6">
            <>
              <Box></Box>
              <Box></Box>
              <Box></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box ></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box><img src={starImg} alt="star" className="star" /></Box>
            </>
            <>
              <Box><img src={starImg} alt="star" className="star" /></Box>
              <Box ></Box>
              <Box></Box>
            </>
            <>
              <Box></Box>
              <Box ></Box>
              <Box></Box>
            </>
          </div>
          <div className='size-[180px] bg-blue-600 flex justify-center items-center'>
            <div className='size-[75%] bg-white grid grid-cols-2 grid-rows-2 justify-center place-items-center rounded-4xl'>
              <div className='rounded-full bg-blue-600 size-10'>
              </div>
              <div className='rounded-full bg-blue-600 size-10'>
              </div>
              <div className='rounded-full bg-blue-600 size-10'>
              </div>
              <div className='rounded-full bg-blue-600 size-10'>
              </div>
            </div>
          </div>
        </section>


      </article>
    </main>
  )
}

interface BoxProps {
  className?: string;
  children?: React.ReactNode;
}
const Box = ({ className, children }: BoxProps) => {
  return (
    <div className={`bg-white size-[30px] border border-black flex justify-center items-center ${className}`}>
      {children}
    </div>
  )
}

export default App
