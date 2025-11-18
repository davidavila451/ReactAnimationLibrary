import React, { useEffect, useState } from "react";
function GlitchEffect(props){
    const [copy, setCopy] = useState([]);
    const [isHovered, setIsHovered] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [copyStyle, setCopyStyle] = useState({});
    var animSpeed = 35;

    useEffect(() => {
        const checkPlaying = async () => {
            if(isPlaying){
                await startChange();
            }else{
                setCopy(resetCopy(props.copy));
            }
        }
        checkPlaying();
    }, [isPlaying]);

    const startChange = async () => {
        //setCopyStyle({animation: `${animSpeed/1000}s ease-in-out 1 glitchFit`});
        for(let i=0; i<props.copy.length; i++){
            let charBuff = props.copy.split('');
            let prevChar = '';
            let prevColor = '';
            let altColor = '';

            prevColor = getRandColor(prevColor);
            altColor = prevColor;
            prevChar = getRandChar(prevChar)
            charBuff[i] = <span style={{color: altColor}}>{prevChar}</span>;
            setCopy(charBuff);
            await wait(animSpeed);

            charBuff = props.copy.split('');
            prevColor = getRandColor(prevColor);
            altColor = prevColor;
            prevChar = getRandChar(prevChar)
            charBuff[i] = <span style={{color: altColor}}>{prevChar}</span>;
            setCopy(charBuff);
            await wait(animSpeed);

            charBuff = props.copy.split('');
            prevColor = getRandColor(prevColor);
            altColor = prevColor;
            prevChar = getRandChar(prevChar)
            charBuff[i] = <span style={{color: altColor}}>{prevChar}</span>;
            setCopy(charBuff);
            await wait(animSpeed);

            charBuff = resetCopy(props.copy);
            setCopy(charBuff);
        }
        setIsPlaying(false);
    };

    return(
        <p
            onMouseEnter={() => setIsPlaying(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={copyStyle}
        >
            {copy}
        </p>
    );
}
export default GlitchEffect;

function wait(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

function resetCopy(copy){
    var returnCopy = [];
    let buff = copy.split('');
    for(let i=0; i<buff.length; i++){
        returnCopy.push(<span>{buff[i]}</span>);
    }
    return returnCopy;
}

function getRandColor(prevColor){
    var randColors = [
        'orange',
        'red',
        'blue',
        'lightgreen'
    ];

    var randColor = prevColor;

    while(prevColor === randColor){
        let randInt = Math.floor(Math.random() * 3);
        randColor = randColors[randInt];
    }

    return(randColor);
}

function getRandChar(prevChar){
    var randChars = [
        '$',
        '!',
        '%',
        '#',
        '@',
        '&',
        '?',
        '+',
        '=',
        '[',
        '>'
    ]
    var randChar = prevChar;

    while(prevChar === randChar){
        let randInt = Math.floor(Math.random() * (randChars.length-1))
        randChar = randChars[randInt];
    }

    return(randChar);
}