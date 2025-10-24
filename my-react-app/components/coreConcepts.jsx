import {
    Styles,
    Hover,
    ResponsiveDesign,
    DarkModeExample,
    ThemeVariablesExample,
    ColorsExample
} from '../components/styling/styles.jsx'
import {useState} from 'react'


export function CoreConcepts() {
    //track what page is active
    const [active, setActive] = useState(null);

    //map above to these states
    const pages = {
        styles: <Styles />,
        hover: <Hover />,
        responsiveDesign: <ResponsiveDesign />,
        darkMode: <DarkModeExample />,
        themeVariables: <ThemeVariablesExample />,
        colors: <ColorsExample />,
    };
    
    
    const coreConcepts = [
        { id: "styles", concept: "Styling with Utility Classes", description: "Tailwind CSS uses utility-first classes to style elements directly in your HTML." },
        { id: "hover", concept: "Hover, focus and other states", description: "Easily apply styles for different states like hover, focus, active, etc. using variant modifiers." },
        { id: "responsiveDesign", concept: "Responsive Design", description: "Create responsive layouts by applying different utility classes at various breakpoints." },
        { id: "darkMode", concept: "Dark Mode", description: "Tailwind CSS has built-in support for dark mode, allowing you to easily switch themes." },
        { id: "colors", concept: "Colors", description: "Tailwind provides a comprehensive color palette that can be easily extended or customized." },
    ];

    return (
        <div className='relative'>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:w-[clamp(20px,50vw,500px)] w-[clamp(20px,40vw,300px)] position-relative ">
                {coreConcepts.map((item) => (
                    <div key={item.id} className="bg-gray-500 border-2 my-1 ml-1 rounded-sm">
                        <button 
                        className="text-[clamp(12px,2vw,16px)] md:text-base font-semibold hover:cursor-pointer rounded-md bg-purple-500 p-2 m-4 text-sm md:text-[clamp(12px,2vw,16px)]"
                        onClick={() => setActive((value) => (value === item.id ? null : item.id))}
                        aria-pressed={active === item.id}>{item.concept}</button>
                        <p className="text-gray-300 text-xs md:text-sm p-3 m-0">{item.description}</p>
                    </div>
                ))}
            </div>
            <div className='absolute top-10 left-[clamp(150px,40%,800px)] md:left-[clamp(150px,50%,600px)] lg:left-[clamp(150px,50%,700px)] p-1'>
                {active && pages[active]}
            </div>
        </div>
    )
}
