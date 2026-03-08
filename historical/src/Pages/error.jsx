import React from 'react';
import './error.css'
import Button from '../Components/common/buttons';
import Nav from '../Components/layout/nav';
import { Link } from 'react-router-dom';

const Error = () => {
    return ( <>
    <div className='error'>
        <Nav />
        <div className='errordiv'>
            <h2 className='four'>404</h2>
            <h2 className='pagenotfound'>Page not found</h2>
            <h2 className='lost'>"Lost in Hollywood's Golden Age"</h2>
            <p className='ep'>Oops! It seems like this page has vanished into the glamorous mist of old Hollywood. The content you're looking for couldn't be found.</p>
            <Link to="/">
                <Button btext="Back to home" />
            </Link>
        </div>
        <h2 className='ebackgroundtext'>Error 404</h2>
    </div>
    </> );
}
 
export default Error;