import React from 'react';
import './home.css'
import Nav from '../Components/layout/nav';
import Button from '../Components/common/buttons';

const Home = () => {
    return ( <>
    <body>
        <Nav />
        <section className='s1'>
            <h2 className='backgroundtext'>Marilyn Monroe</h2>
            <div className='s1div'>
                <div className='s1child'>
                    <h2 className='mm'>Marilyn Monroe</h2>
                    <h3>Hollywood Icon of the 1950s</h3>
                    <p className='a'>Marilyn Monroe was one of the most iconic actresses of the 1950s. Known for her beauty, charisma, and unforgettable performances, she became a global symbol of glamour and Hollywood fame.</p>
                    <Button 
                    btext= 'Explore Her Story'/>
                </div>
                <div className='s1img'></div>
            </div>
        </section>
    </body>
    </> );
}
 
export default Home;