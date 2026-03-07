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
        <section className='s2'>
            <div className='s2div1'>
                <div className='s2child'>
                    <h4>Who Was Marilyn Monroe?</h4>
                    <p className='p'>Marilyn Monroe (1926–1962) shone like a star both on and off the silver screen. From a challenging childhood to the glitz of Hollywood, she became a symbol of glamour, charm, and bold individuality, starring in unforgettable films like Some Like It Hot and Gentlemen Prefer Blondes. Her smile, style, and magnetic presence captured the imagination of a generation—and still do today.
                        More than just an icon of beauty, Marilyn was a muse, a dreamer, and a woman of depth. Her influence on fashion, art, and popular culture remains timeless, blending vulnerability with strength, and leaving a legacy that continues to inspire creativity, admiration, and fascination around the world.</p>
                     <Button 
                    btext= 'Read More'/>
                </div>
                <div className='s2img'></div>
            </div>
            <h2 className='backgroundtext b2'>Marilyn Monroe</h2>
        </section>
    </body>
    </> );
}
 
export default Home;