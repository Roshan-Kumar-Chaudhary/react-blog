import { useState } from 'react';
import roshanImage from './assets/roshan.png'; // path relative to InlineCss.jsx

const ImageCss = () => {

    const [cardStyle, setCardStyle] = useState(
        {
            border: "1px solid #cccccc3b",
            width: "200px",
            boxShadow: "1px 2px 3px 0px #cccccc57",
            margin: "10px"
        }

    )

    const [textColor, setTextColor] = useState('red')
    const [grid,setGrid] =useState(true)

    const updateTheme = (bgColor, textColor) => {
        // console.log(bgColor, textColor);
        setCardStyle({ ...cardStyle, backgroundColor: bgColor })
        setTextColor(textColor)

    }
    return (
        <>

            <button onClick={() => updateTheme("#cccc", "green")}> Gray Theme</button>
            <button onClick={() => updateTheme("white", "black")}> Default Theme</button>
            <button onClick={()=> setGrid(!grid)}>Toggle Grid</button>
            <div style={{ display: grid?"flex":"block", flexWrap: "wrap" }}>
                <div style={cardStyle}>
                    <img style={{ width: "200px" }} src={roshanImage} alt="Roshan" />
                    <div style={{ padding: "10px", color: textColor }}>
                        <h4>Roshan Chaudhary</h4>
                        <p>Software Developer</p>
                    </div>
                </div>
                <div style={cardStyle}>
                    <img style={{ width: "200px" }} src={roshanImage} alt="Roshan" />
                    <div style={{ padding: "10px", color: textColor }}>
                        <h4>Roshan Chaudhary</h4>
                        <p>Software Developer</p>
                    </div>
                </div> <div style={cardStyle}>
                    <img style={{ width: "200px" }} src={roshanImage} alt="Roshan" />
                    <div style={{ padding: "10px", color: textColor }}>
                        <h4>Roshan Chaudhary</h4>
                        <p>Software Developer</p>
                    </div>
                </div> <div style={cardStyle}>
                    <img style={{ width: "200px" }} src={roshanImage} alt="Roshan" />
                    <div style={{ padding: "10px", color: textColor }}>
                        <h4>Roshan Chaudhary</h4>
                        <p>Software Developer</p>
                    </div>
                </div>
            </div>
        </>

    );
};

export default ImageCss;
