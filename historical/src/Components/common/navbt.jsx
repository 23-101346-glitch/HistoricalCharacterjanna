import React from 'react';
import './navbt.css';

const Navbt = (props) => {
    return (
        <a  href={props.link} className="navbtt">
            {props.navbt}
        </a>
    );
}

export default Navbt;