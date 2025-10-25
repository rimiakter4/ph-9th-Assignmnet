
import { Suspense, use } from 'react';
import Plants from './plants';
import PlantCard from './plantCard';
// import { useLoaderData, useParams } from 'react-router';
const plantPromise=fetch('/plants.json').then((res)=>res.json())


const TopIndoorPlant = () => {
const plants=use(plantPromise)

// useEffect(() => {
//    const plantd = plantsCata.find(p => p.plantId === parseInt(plantId));
//    console.log(plantd)
// }, [plantsCata, plantId])
// useEffect(()=>{const plantd = plantsCata.find(p => p.id === parseInt(plantId));
//   console.log(plantd)
// },[plantsCata,plantId])
// const plantd = plantsCata.find(p => p.plantId === parseInt(plantId));
// console.log(plantd)
 
    return (
        <div className='w-10/12 mx-auto mt-19'>
          <h1 className='text-4xl text-center font-bold mb-7 '>

Top Rated Indoor Plants
</h1>
      <div className='grid lg:grid-cols-4 grid-cols-1 gap-3 '>

{/* {
plantsCata.map(plant=> <PlantCard key={plant.plantId} plant={plant}></PlantCard>
  )
} */}
 {plants.map(plant => (
    <PlantCard key={plant.plantId} plant={plant} />
  ))}

      </div>


        </div>
    );
};

export default TopIndoorPlant;