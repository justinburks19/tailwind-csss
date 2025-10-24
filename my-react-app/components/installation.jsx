export function Installation() {
    const steps = [
        {step: 1, instruction: `npm create vite@latest my-react-app -- --template react`},
        {step: 2, instruction: `Install Tailwind css via terminal npm install tailwindcss @tailwindcss/vite`},
        {step: 3, instruction: `Add the @tailwindcss/vite to vite.config.js import tailwindcss from '@tailwindcss/vite'} \nplugins: [react(), tailwindcss()],`},
        {step: 4, instruction: `Add @import 'tailwindcss'; to index.css. And also import tailwindcss within it! The very root folder to run it all`},
        {step: 5, instruction: `Run the build via packages, scripts-dev. Right click dev and run build or npm run dev.`}
    ]
    return (
        <>
        <div className="p-4 bg-yellow-500 rounded-lg shadow-lg m-5 w-8/12 mx-auto">
            <h2 className="flex justify-center">Installing Tailwind CSS</h2>
        </div>
        <div className="mt-4 grid grid-cols-1 w-[clamp(300px,90%,1500px)] mx-auto border-2 rounded-md bg-green-300 shadow-2xl">
            {steps.map(({ step, instruction }) => (
                <div key={step} className=" p-2 border-b border-black-300 flex flex-wrap">
                    <span className="flex align-left border-r pr-2">Step {step}:</span> 
                    <span className="flex m-auto">{instruction}</span>
                </div>
            ))}
        </div>
        </>
    );
}