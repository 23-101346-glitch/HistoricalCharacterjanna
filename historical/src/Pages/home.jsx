import React, { useEffect, useRef } from 'react';
import './home.css';
import Nav from '../Components/layout/nav';
import Button from '../Components/common/buttons';
import Slidetrackimg from '../Components/common/slidetrackimg';

import m1 from '../assets/m1.png';
import m2 from '../assets/m2.png';
import m3 from '../assets/m3.png';
import m4 from '../assets/m4.png';
import m5 from '../assets/m5.png';
import m6 from '../assets/m6.png';
import music from '../assets/game-show-airstream-main-version-41856-00-58.mp3';
import Footer from '../Components/layout/footer';

const Home = () => {

  const audioRef = useRef(null);

  const playMusic = () => {
    audioRef.current.play();
  };

  const pauseMusic = () => {
    audioRef.current.pause();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('.fadein, .slide-left, .slide-right');
    elements.forEach(el => observer.observe(el));

    return () => elements.forEach(el => observer.unobserve(el));
  }, []);

  const images = [m1, m2, m3, m4, m5, m6];

  return (
    <>
      <Nav />
      

      {/* HERO */}
      <section id="home" className='s1 fadein slide-left'>
        <h2 className='backgroundtext'>Marilyn Monroe</h2>

        <div className='s1div'>
          <div className='s1child'>
            <h2 className='mm'>Marilyn Monroe</h2>
            <h3>Hollywood Icon of the 1950s</h3>

            <p className='a'>
              Marilyn Monroe was one of the most iconic actresses of the 1950s. Known for her beauty, charisma, and unforgettable performances, she became a global symbol of glamour and Hollywood fame.
            </p>

            <Button btext='Explore Her Story' />
          </div>

          <div className='s1img slide-right'></div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className='s2 fadein slide-left'>
        <div className='s2div1'>
          <div className='s2child'>
            <h4>Who Was Marilyn Monroe?</h4>

            <p className='p'>
              Marilyn Monroe (1926–1962) shone like a star both on and off the silver screen. From a challenging childhood to the glitz of Hollywood, she became a symbol of glamour, charm, and bold individuality.
            </p>

            <Button btext='Read More' />
          </div>

          <div className='s2img slide-right'></div>
        </div>

        <h2 className='backgroundtext b2'>Marilyn Monroe</h2>
      </section>

      {/* COLLAGE */}
      <section id="collage" className='s3 fadein slide-left'>
        <h4 className='r'>Collage</h4>
        <h3 className='r'>Hollywood Icon of the 1950s</h3>

        <div className='filtape'>
          <div className='slide-track'>
            {Array(3).fill(images).flat().map((img, index) => (
              <Slidetrackimg key={index} img1={img} />
            ))}
          </div>
        </div>

        <Button btext='View More' />
        <div className='kiss'></div>
      </section>

      {/* TIMELINE */}
      <section id="timeline" className='s4'>
        <h4 className='r'>Timeline</h4>

        <h2 className='year'>1953</h2>

        <p className='r yp'>
          In 1953, Marilyn Monroe gained major recognition after starring in the musical comedy Gentlemen Prefer Blondes.
        </p>

        <div className='s4line'></div>

        <div className='yearsdiv'>
          <h2 className='yearr'>1926</h2>
          <h2 className='yearr rr'>1953</h2>
          <h2 className='yearr'>1955</h2>
          <h2 className='yearr'>1959</h2>
          <h2 className='yearr'>1962</h2>
        </div>

        <div className='img11'></div>
        <div className='img22'></div>
      </section>

      {/* QUOTE */}
      <section id="quotes" className='s5 fadein slide-left'>
        <div className='s5div'>
          <h2 className='quote'>
            “Imperfection is beauty, madness is genius, and it's better to be absolutely ridiculous than absolutely boring.”
            <br />
            — Marilyn Monroe
          </h2>
        </div>
      </section>

      {/* MUSIC */}
      <section id="music" className='s6 fadein slide-left'>
        <div className='s6div'>
          <h4 className='r'>Step Into the Golden Age of Hollywood</h4>

          <div className='s6div2'>
            <div className='s6child'>
                <h2 className='music'>music</h2>

            <div className='musicdiv'>

              <h5 className='musictitle'>1950s Hollywood Jazz</h5>

              <audio ref={audioRef}>
                <source src={music} type='audio/mpeg' />
              </audio>

              <div className='music-controls'>
                <button className='playbtn' onClick={playMusic}>▶ Play</button>
                <button className='pausebtn' onClick={pauseMusic}>⏸ Pause</button>
              </div>

            </div>
            </div>
            <div className='musicimg'></div>
          </div>
          
        </div>
      </section>
            <Footer />
    </>
  );
};

export default Home;