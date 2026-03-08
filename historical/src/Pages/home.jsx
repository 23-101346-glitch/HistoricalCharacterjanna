import React, { useEffect } from 'react';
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

const Home = () => {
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
      {/* Hero Section */}
      <section className='s1 fadein slide-left'>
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

      {/* About Section */}
      <section className='s2 fadein slide-left'>
        <div className='s2div1'>
          <div className='s2child'>
            <h4>Who Was Marilyn Monroe?</h4>
            <p className='p'>
              Marilyn Monroe (1926–1962) shone like a star both on and off the silver screen. From a challenging childhood to the glitz of Hollywood, she became a symbol of glamour, charm, and bold individuality, starring in unforgettable films like Some Like It Hot and Gentlemen Prefer Blondes. Her smile, style, and magnetic presence captured the imagination of a generation—and still do today. More than just an icon of beauty, Marilyn was a muse, a dreamer, and a woman of depth. Her influence on fashion, art, and popular culture remains timeless, blending vulnerability with strength, and leaving a legacy that continues to inspire creativity, admiration, and fascination around the world.
            </p>
            <Button btext='Read More' />
          </div>
          <div className='s2img slide-right'></div>
        </div>
        <h2 className='backgroundtext b2'>Marilyn Monroe</h2>
      </section>

      {/* Collage Section */}
      <section className='s3 fadein slide-left'>
        <h4 className='r'>Collage</h4>
        <h3 className='r'>Hollywood Icon of the 1950s</h3>
        <div className='filtape'>
          <div className='slide-track'>
            {Array(3)
              .fill(images) 
              .flat()
              .map((img, index) => (
                <Slidetrackimg key={index} img1={img} />
              ))}
          </div>
        </div>
        <Button btext='View More' />
        <div className='kiss'></div>
      </section>
      <section className='s4'>
        <h2 className='year'>1953</h2>
        <p className='r yp'>In 1953, Marilyn Monroe gained major recognition after starring in the musical comedy Gentlemen Prefer Blondes. Her performance, especially the famous song “Diamonds Are a Girl’s Best Friend,” made her an international star and solidified her image as the glamorous “blonde bombshell” of Hollywood.</p>
        <div className='s4line'></div>
        <div className='yearsdiv'>
            <h2 className='yearr'>1926</h2>
            <h2 className=' yearr rr'>1953</h2>
            <h2 className='yearr'>1955</h2>
            <h2 className='yearr'>1959</h2>
            <h2 className='yearr'>1962</h2>
        </div>
        <div className='img11'></div>
        <div className='img22'></div>
      </section>
    </>
  );
};

export default Home;