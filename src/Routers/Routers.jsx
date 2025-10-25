import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Home from "../Pages/Home";
import Plants from "../Pages/plants";
import TopIndoorPlant from "../Pages/TopIndoorPlant";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthenticationLayout from "../Layouts/AuthenticationLayout";
import Eorr from "../Pages/Eorr";
import PlantDetails from "../Pages/PlantDetails";

const router =createBrowserRouter([{

    path:'/',
  element: <HomeLayouts></HomeLayouts>,
  children:[{
    path:"",
    element:<Home></Home>,
    // loader:()=>fetch('/plants.json')
  },
  {
    path:'/topPlants',
    element:<TopIndoorPlant></TopIndoorPlant>



  },
 
{
    path:'/plants',
    element:<Plants></Plants>,
   
}
]




}
,{
    path:'/auth',
    element :<AuthenticationLayout></AuthenticationLayout>,
    children:[

      {
        path:'/auth/login',
        element:<Login></Login>
      },
      {
        path:'/auth/register',
        element:<Register></Register>
      }
    ]
}
,
{
    path : '/*',
    element: <Eorr></Eorr>
},

 { path:'/plant/:plantId',
    element:<PlantDetails></PlantDetails>,
    loader:()=>fetch('/plants.json')

  },





]);
export default router;