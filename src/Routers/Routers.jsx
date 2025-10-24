import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Home from "../Pages/Home";
import Plants from "../Pages/plants";
import TopIndoorPlant from "../Pages/TopIndoorPlant";

const router =createBrowserRouter([{

    path:'/',
  element: <HomeLayouts></HomeLayouts>,
  children:[{
    path:"",
    element:<Home></Home>,
    // loader:()=>fetch('/plants.json')
  },
  {
    path:'/topPlants/:plantId',
    element:<TopIndoorPlant></TopIndoorPlant>,
loader: () => fetch("/plants.json")


  },
{
    path:'/plants',
    element:<Plants></Plants>,
   
}
]




}
,{
    path:'/auth',
    element : <h2> authentication layout </h2>
}
,
{
    path : '/*',
    element: <h2>eoror404</h2>
}






]);
export default router;