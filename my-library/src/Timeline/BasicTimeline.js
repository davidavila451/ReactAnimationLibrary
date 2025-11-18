import { useState } from 'react';
import './Timeline.css';
import '../Animania.css';

function BasicTimeline(props){
    var timelineItems = props.list;
    var timelineCards = [];
    var timelineBlips = [];
    const [key, setKey] = useState(0);

    const prevCard = () => {
        setKey(endChecker(key - 1, timelineItems.length));
    };

    const nextCard = () => {
        setKey(endChecker(key + 1, timelineItems.length));
    };

    const handleJump = (index) => {
        setKey(index);
    };

    for(let i=0; i<timelineItems.length; i++){
        if(i === key){
            timelineCards.push(
                <div className="timelineCard" style={{transform: `translateX(${-(key * 100)}%)`, transition: 'transform 1s linear, opacity 1s linear', opacity: 1}}>
                    <div className="cardYear">
                        <h3>{timelineItems[i].year}</h3>
                    </div>
                    <div className="cardCopy">
                        <p>{timelineItems[i].copy}</p>
                    </div>
                </div>
            );
        }else{
            timelineCards.push(
                <div className="timelineCard" style={{transform: `translateX(${-(key * 100)}%)`, transition: 'transform 1s linear, opacity 1s linear', opacity: 0}}>
                    <div className="cardYear">
                        <h3>{timelineItems[i].year}</h3>
                    </div>
                    <div className="cardCopy">
                        <p>{timelineItems[i].copy}</p>
                    </div>
                </div>
            );
        }
    }

    for(let i=0; i<timelineItems.length; i++){
        if(i === key){
            timelineBlips.push(
                <div className="blip" style={{transform: `translateX(${-(key * 100)}%)`, transition: 'transform 1s linear'}}>
                    <i className="fas fa-circle"></i>
                    <p>{timelineItems[i].year}</p>
                </div>
            );
        }else{
            timelineBlips.push(
                <div className="blip" style={{transform: `translateX(${-(key * 100)}%)`, transition: 'transform 1s linear'}} onClick={() => handleJump(i)}>
                    <i className="far fa-circle bottomCircle"></i>
                    <p>{timelineItems[i].year}</p>
                </div>
            );
        }
    } 

    return(
        <div className="TimelineBox">
            <div className="timelineCardContainer">
                <div className="timelineCards">
                    {timelineCards}
                </div>
            </div>
            <div className="arrows">
                <button className="prevCard" onClick={prevCard}><i className="fas fa-chevron-left"></i></button>
                <button className="nextCard" onClick={nextCard}><i className="fas fa-chevron-right"></i></button>
            </div>
            <div className="timelineContent">
                <div className="timeline">
                    <div className="blipContainer">
                        {timelineBlips}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BasicTimeline;

function endChecker(key, listLength){
    if(key>listLength-1){
        return(0 + (key - (listLength)));
    }else if(key<0){
        return(listLength-1);
    }else{
        return(key);
    }
}