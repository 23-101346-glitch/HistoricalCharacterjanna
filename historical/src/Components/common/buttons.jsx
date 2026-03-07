import React from 'react';
import './button.css'

const Button = (props) => {
    return ( <>
    <button>
        <h2 className='btext'>{props.btext}</h2>
    </button>
    </> );
}
 
export default Button;