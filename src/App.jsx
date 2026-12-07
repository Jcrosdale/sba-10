// Imports
import React, {useState} from 'react';
import { Routes, Route } from 'react-router-dom';

import Category from './pages/Category';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import Recipe from './pages/Recipe';
import Search from './pages/Search';

import Navbar from './components/Navbar';

export default function App() {

  return (
    <div>

      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/category/:categoryName' element={<Category />} />
        <Route path='/recipe/:recipeId' element={<Recipe />} />
        <Route path='/favorites' element={<Favorites />} />
        <Route path='/search' element={<Search />} />
      </Routes>
    </div>
  )
}