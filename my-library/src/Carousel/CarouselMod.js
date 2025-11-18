import { useEffect, useState } from 'react';
import "./Carousel.css";
import "../Animania.css";

function CarouselMod(props){
    const carouselItems = props.list ? props.list : console.error("You forgot the list bozo");
    const carouselSpeed = props.speed ? props.speed : 0;
    const carouselDirection = props.direction ? props.direction : "";
    const carouselType = props.type ? props.type : "";
    const [key, setKey] = useState(0);
    var elements;
    var carouselStyle;
    var animSpeed = (carouselSpeed) / 1000;

    if(carouselType === "linear"){
        switch(carouselDirection){
            case "left":
                carouselStyle = {
                    animation: `${animSpeed}s linear infinite L2R`
                };
                break;
            case "right":
            default:
                carouselStyle = {
                    animation: `${animSpeed}s linear infinite R2L`
                };
                break;
        }
    }

    useEffect(() => {
        if(carouselType === "auto"){
            const interval = setInterval(() => {
                switch(carouselDirection){
                    case "left":
                        setKey(prevKey => endChecker(prevKey-1, carouselItems.length));
                        break;
                    case "right":
                    default:
                        setKey(prevKey => endChecker(prevKey+1, carouselItems.length));
                        break;
                }
            }, carouselSpeed);

            return () => clearInterval(interval);
        }
    }, []);

    const handleLeftC = () => {
        setKey(endChecker(key-1, carouselItems.length));
    }

    const handleRightC = () => {
        setKey(endChecker(key+1, carouselItems.length));
    }

    switch(carouselType){
        case "linear":
            elements = LinearCarousel(carouselItems, carouselStyle, props.VI?props.VI:1);
            break;
        case "auto":
        default:
            elements = StaticCarousel(carouselItems, props.VI?props.VI:1, key);
            break;
    }

    return (
        <div className="carouselBox">
            {carouselType === "" ||  carouselType === "auto" ? <i className="fas fa-chevron-left" onClick={handleLeftC}></i> : <></>}
            {carouselType === "linear" ? <p>I</p> : <></>}
            {elements}
            {carouselType === "" ||  carouselType === "auto" ? <i className="fas fa-chevron-right" onClick={handleRightC}></i> : <></>}
            {carouselType === "linear" ? <p>I</p> : <></>}
        </div>
    );
}
export default CarouselMod;

function endChecker(key, listLength){
    if(key>listLength-1){
        return(0 + (key - (listLength)));
    }else if(key<0){
        return(listLength-1);
    }else{
        return(key);
    }
}

function StaticCarousel(carouselItems, VI, key){
    var returnElements;

    if(VI > 1){
        returnElements = []; 
        for (let i=0; i<VI; i++){
            returnElements.push(<p className="carouselItem">{carouselItems[endChecker(key+i, carouselItems.length)].text}</p>);
        }
    }else{
        returnElements = <p className="carouselItem">{carouselItems[key].text}</p>;
    }

    return(
        <div className="StaticCarouselItemBox">
            {returnElements}
        </div>
    );
}

function LinearCarousel(carouselItems, carouselStyle, VI){
    var returnElements = new Array(carouselItems.length);
    var linearBoxItems = [];

    for (let i=0; i<carouselItems.length; i++){
        returnElements[i] = <p className="carouselItem">{carouselItems[i].text}</p>;
    }

    for (let i=0; i<VI; i++){
        linearBoxItems.push(<div className="carouselGroup" style={carouselStyle}>{returnElements}</div>);
    }

    return(
        <div className="LinearCarouselItemBox">
            {linearBoxItems}
        </div>
    )
}