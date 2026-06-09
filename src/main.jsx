import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import "@geotab/zenith/dist/index.css";
import './index.css';
import App from './App.jsx'
import axios from "axios";
import { Appprovider } from './context/AppContext.jsx'
axios.defaults.withCredentials = true;

createRoot(document.getElementById('root')).render(
  <Appprovider>


    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Appprovider>
)
