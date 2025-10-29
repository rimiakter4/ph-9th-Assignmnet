import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import router from './Routers/Routers.jsx'
  import { ToastContainer} from 'react-toastify';
import { EmailAuthProvider } from 'firebase/auth/web-extension'
import Provider from './AuthProvider/Provider.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
 

   
    <Provider> <RouterProvider router={router}></RouterProvider>    <ToastContainer /> </Provider>

  </StrictMode>,
)
