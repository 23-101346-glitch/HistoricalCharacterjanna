import React from 'react';
import './nav.css'
import Navbt from '../common/navbt';

const Nav = () => {
    return ( <>
    <nav className='nav'>
        <div className='navdiv1'>
            <h1  className='logo'>Marilyn Monroe</h1>
            <div className='navdiv2'>
               <Navbt navbt="Home" link="#home"/>
                <Navbt navbt="About" link="#about"/>
                <Navbt navbt="Collage" link="#collage"/>
                <Navbt navbt="Timeline" link="#timeline"/>
                <Navbt navbt="Quotes" link="#quotes"/>
                <Navbt navbt="Music" link="#music"/>
            </div>
            
        </div>
        <div className='navline'></div>
    </nav>
    
    </> );
}
 
export default Nav;