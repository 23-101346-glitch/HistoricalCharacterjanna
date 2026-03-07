import React from 'react';
import Home from './Pages/home';
import Error from './Pages/error'
import { BrowserRouter, Routes , Route } from 'react-router-dom';


function Paths() {
    return (

    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Error />} />

    </Routes>
    </BrowserRouter>
    );
}
 
export default Paths;