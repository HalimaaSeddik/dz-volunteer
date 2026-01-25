import { useState } from 'react'
import Cards from './componments/Cards'
import Button from "./componments/Button";
import Footer from "./componments/Footer";
import './App.css'
import Navbar from './componments/Navbar'

import About from './pages/About'
import Home from './pages/Home'
import Section from './componments/Section';
import Signup from './pages/Signup';
import routes from './router/routes.jsx';
import { useRoutes } from 'react-router-dom';
  function AppRoutes() {
  const element = useRoutes(routes);
  return element;
}

function App() {
 

  return (
    <>
    <AppRoutes />

    </>
  )
}

export default App
