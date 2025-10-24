import { createBrowserRouter } from "react-router";
import HomeLayouts from "../Layouts/HomeLayouts";
import Home from "../Pages/Home";

const router =createBrowserRouter([{

    path:'/',
  element: <HomeLayouts></HomeLayouts>,
  children:[{
    path:"",
    element:<Home></Home>
  },
{
    
}]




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