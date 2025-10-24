//A example of the full power of styling with utility classes in tailwindcss
export function Styles() {
    //tailwind command what they do down to the tea ;)
    const tailwindClasses = [
    //some of the important features used in the example for styling
    {className: "bg-white", description: "Sets the background color to white." },
    {className: "p-1", description: "Applies padding of 0.25rem (4px) on all sides." },
    {className: "p-2", description: "Applies padding of 0.5rem (8px) on all sides." },
    {className: "p-3", description: "Applies padding of 0.75rem (12px) on all sides." },
    {className: "p-4", description: "Applies padding of 1rem (16px) on all sides." },
    {className: "border-1", description: "Applies a border with a width of 1px." },
    {className: "border-2" , description: "Applies a border with a width of 2px." },
    {className: "border-3", description: "Applies a border with a width of 3px." },
    {className: "rounded", description: "Applies a border radius." },
    {className: "rounded-sm", description: "Applies a small border radius." },
    {className: "rounded-lg", description: "Applies a large border radius." },
    {className: "shadow-sm", description: "Applies a small box shadow." },
    {className: "shadow-md", description: "Applies a medium box shadow." },
    {className: "shadow-lg", description: "Applies a large box shadow." },
    {className: "hover:shadow-sm", description: "Applies a smaller box shadow on hover." },
    {className: "hover:shadow-md", description: "Applies a medium box shadow on hover." },
    {className: "hover:shadow-lg", description: "Applies a larger box shadow on hover." },
    {className: "grid grid-cols-2", description: ["Creates a grid layout with 2 columns.", "second one :)"]},
    ];

    return (
        <div className="p-7 bg-gray-200 rounded-lg shadow-lg w-[clamp(110px,75%,350px)] sm:w-[clamp(110px,95%,450px)] md:w-[clamp(110px,100%,900px)] m-auto">
            <div className="grid grid-cols-1">
                <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 m-auto">
                    <h3 className="text-[clamp(12px,3vw,24px)] font-semibold mb-2 border-b ">Tailwind CSS Styling Example</h3>
                    <ol className="text-sm list-decimal text-gray-700">
                    <li className="">I used bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 to create this card.</li>
                    <li> Then i used text-xl font-semibold mb-2 for the title and text-gray-600 mb-4 for the description.</li>
                    </ol>
                    {/* List of utility classes used */}
                    <ul>
                        {tailwindClasses.map((item, index) => (
                            <li key={index} 
                            className="text-sm text-gray-700">
                                <strong>{item.className}:</strong> {item.description}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
//A exmple of the power of hover, focus and other states in tailwindcss
export function Hover() {
    return (
        <div className="p-7 bg-gray-200 rounded-lg shadow-lg w-[clamp(110px,75%,350px)] sm:w-[clamp(110px,95%,450px)] md:w-[clamp(110px,100%,900px)] m-auto">
            <div className="grid grid-cols-1">
                <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 m-auto">
                    <h3 className="text-[clamp(12px,2vw,16px)] font-semibold mb-2 border-b">Tailwind CSS Hover Example</h3>
                    <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-opacity-50">
                        Hover me
                    </button>
                    <p className="mt-4 text-sm text-gray-700">
                        This button changes color on hover and has a focus ring when focused.
                    </p>
                </div>
            </div>
        </div>
    )
}
//A example of responsive design in tailwindcss
export function ResponsiveDesign() {
    return (
        <div className="p-7 bg-gray-200 rounded-lg shadow-lg w-[clamp(110px,75%,350px)] sm:w-[clamp(110px,95%,450px)] md:w-[clamp(110px,100%,900px)] m-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-md m-auto">
                    <h3 className="text-[clamp(12px,2vw,16px)] font-semibold mb-2 border-b">Responsive Box 1</h3>
                    <p className="text-sm text-gray-700">
                        This box adjusts its size based on the screen width.
                    </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md m-auto">
                    <h3 className="text-[clamp(12px,2vw,16px)] font-semibold mb-2 border-b">Responsive Box 2</h3>
                    <p className="text-sm text-gray-700">
                        Resize the browser window to see the layout change.
                    </p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md m-auto">
                    <h3 className="text-[clamp(12px,2vw,16px)] font-semibold mb-2 border-b">Responsive Box 3</h3>
                    <p className="text-sm text-gray-700">
                        Tailwind's responsive utilities make it easy to create flexible layouts.
                    </p>
                </div>
            </div>
        </div>
    )
}

//A example of dark mode styling in tailwindcss
export function DarkModeExample() {
    return (    
        <div className="p-7 bg-gray-200 dark:bg-gray-800 rounded-lg shadow-lg w-[clamp(110px,75%,350px)] sm:w-[clamp(110px,95%,450px)] md:w-[clamp(110px,100%,900px)] m-auto">
            <div className="grid grid-cols-1">
                <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-md m-auto">
                    <h3 className="text-[clamp(12px,2vw,16px)] font-semibold mb-2 border-b text-gray-900 dark:text-gray-100">Tailwind CSS Dark Mode Example</h3>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                        This card adapts to dark mode using Tailwind CSS utility classes.
                    </p>
                </div>
            </div>
        </div>
    )
}
//A example of using theme variables in tailwindcss
export function ThemeVariablesExample() {
    return (
        <div className="p-7 bg-gray-200 rounded-lg shadow-lg w-[clamp(110px,75%,350px)] sm:w-[clamp(110px,95%,450px)] md:w-[clamp(110px,100%,900px)] m-auto">
            <div className="grid grid-cols-1">
                <div className="bg-primary p-4 rounded-lg shadow-md m-auto">
                    <h3 className="text-[clamp(12px,2vw,16px)] font-semibold mb-2 border-b text-white">Tailwind CSS Theme Variables Example</h3>
                    <p className="text-sm text-white">
                        This card uses custom theme colors defined in the Tailwind configuration.
                    </p>
                </div>
            </div>
        </div>
    )
};
//A example of adding colors in tailwindcss
export function ColorsExample() {
    const colors = [
    'bg-red-500','bg-blue-500','bg-green-500','bg-yellow-500','bg-purple-500',
    'bg-pink-500','bg-zinc-500','bg-gray-500','bg-orange-500','bg-amber-500',
    'bg-cyan-500','bg-lime-500','bg-emerald-500','bg-rose-500','bg-violet-500'
    ];
    return (
        < div className="p-1 bg-gray-200 rounded-lg shadow-lg w-[clamp(210px,75%,350px)] sm:w-[clamp(110px,95%,450px)] md:w-[clamp(110px,90%,1000px)] m-0 grid grid-cols-3 ">
            {colors.map ((color) => {
                return (
                <div className={`${color} p-1 rounded-lg shadow-md m-auto w-[clamp(10px,90%,600px)]`}>
                    <h3 className=" text-[clamp(5px,2vw,16px)] font-semibold border-b text-white">Tailwind CSS Colors Example</h3>
                    <p className="text-[clamp(6px,2vw,16px)] text-white">
                        This card uses the {color} color from Tailwind's color palette.
                    </p>
                    
                </div>
                )
            })}  
        </div>     
        )
};

