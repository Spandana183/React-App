
// Rendering Arrays in react,create components folder inside that create a file called data.js

import { createRoot } from 'react-dom/client';
import Data from "./Components/Data.js";
import App from './App';


const root = createRoot(document.getElementById('root'));

function Card() {
    return (<>
        <header className='main'>MENU CARDS</header>

        <div className='mainParent'>
        { Data.map((item) => (
            <App props={{ item }} />
        )) }

        </div>

    </>);
}
root.render(<Card/>);




