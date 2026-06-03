import React, { useState } from 'react';
import Random from './components/Random';
import Tag from './components/Tag';
import './App.css';

function App() {
  return (
    <div className='w-full min-h-screen flex flex-col background relative pb-10'>
      <h1 className='bg-white rounded-md w-11/12 text-center mt-[40px] mx-auto px-10 py-2 text-4xl font-bold shadow-md'>
        RANDOM GIFS
      </h1>
      <div className='flex flex-col gap-y-6'>
        <Random />
        <Tag />
      </div>
    </div>
  );
}

export default App;