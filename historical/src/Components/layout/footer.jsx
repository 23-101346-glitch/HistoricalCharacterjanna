import React from 'react';
import './footer.css'

const Footer = () => {
    return ( <>
    <footer className="footer">
        <div className="footerdiv">

            <h2 className="footerlogo">Marilyn Monroe</h2>

            <p className="footertext">
            A tribute to the timeless Hollywood icon whose beauty, talent, and charm
            defined an era of cinema.
            </p>

            <div className="footerlinks">
            <ul class="footerlinks">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#timeline">Timeline</a></li>
                <li><a href="#collage">Collage</a></li>
            </ul>
            </div>

            <p className="copyright">
            © 2026 Marilyn Monroe Tribute • Designed by Janna
            </p>

        </div>
        </footer>
    </> );
}
 
export default Footer;