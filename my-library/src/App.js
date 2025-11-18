import './App.css';
import CarouselMod from './Carousel/CarouselMod';
import BasicTimeline from './Timeline/BasicTimeline';
import GlitchEffect from './WordEffects/GlitchEffect';

function App() {
  var carouselList = [
    {
      text: "A",
    },
    {
      text: "B",
    },
    {
      text: "C",
    },
    {
      text: "D"
    }
  ]

  var timelineList = [
    {
      year: "1990",
      copy: "This is the year 1990. Some stuff happened during this year."
    },
    {
      year: "2000",
      copy: "This is the year 2000. Some stuff happened during this year."
    },
    {
      year: "2010",
      copy: "This is the year 2010. Some stuff happened during this year."
    },
    {
      year: "2020",
      copy: "This is the year 2020. Some stuff happened during this year."
    },
    {
      year: "2030",
      copy: "This is the year 2030. Some stuff happened during this year."
    },
  ]

  return (
    <div className='App'>
      <div className='Row'>
        <h2 className='ShowcaseTitle'>Carousels</h2>
        <div className='Showcase'>
          <h3>Basic Carousel</h3>
          <CarouselMod
            list = {carouselList}
          />
          <h3>Basic Auto Carousel</h3>
          <CarouselMod
            list = {carouselList}
            speed = {1000}
            type = "auto"
            direction = "right"
          />
          <h3>Upgraded Carousel</h3>
          <CarouselMod
            list = {carouselList}
            VI = {2}
          />
          <h3>Upgraded Auto Carousel</h3>
          <CarouselMod
            list = {carouselList}
            VI = {4}
            type = "auto"
            speed = {1000}
            direction = "right"
          />
          <h3>Conveyor Carousel</h3>
          <CarouselMod
            list = {carouselList}
            VI = {4}
            type = "linear"
            speed = {2000}
            direction = "right"
          />
          <h3>The Carousel Mod</h3>
          <CarouselMod
            list = {carouselList}
            VI = {4}
            type = "linear"
            speed = {2000}
            direction = "left"
          />
        </div>
      </div>
      <div className='Row'>
        <h2 className='ShowcaseTitle'>Timelines</h2>
        <div className='Showcase'>
          <h3>Basic Timeline</h3>
          <BasicTimeline
            list = {timelineList}
          />
        </div>
      </div>
      <div className='Row'>
        <h2 className='ShowcaseTitle'>Text Effects</h2>
        <div className='Showcase'>
          <h3>Linear Glitch Effect</h3>
          <GlitchEffect
            copy = {"Text"}
          />
          <h3>AAO Glitch Effect</h3>
          <GlitchEffect
            copy = {"Text"}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
