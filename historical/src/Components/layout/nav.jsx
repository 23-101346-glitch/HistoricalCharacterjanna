import React from 'react';
import './nav.css'
import Navbt from '../common/navbt';

const Nav = () => {
    return ( <>
    <nav className='nav'>
        <div className='navdiv1'>
            <h1  className='logo'>Marilyn Monroe</h1>
            <div className='navdiv2'>
                <Navbt 
                navbt="Home"/>
                <Navbt 
                navbt="About"/>
                <Navbt 
                navbt="Collage"/>
                <Navbt 
                navbt="Timeline"/>
                <Navbt 
                navbt="Quotes"/>
                <Navbt 
                navbt="Music"/>
            </div>
            
        </div>
        <div className='navline'></div>
    </nav>
    
    </> );
}
 
export default Nav;