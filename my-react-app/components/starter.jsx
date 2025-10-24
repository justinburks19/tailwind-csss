export function Starter() {
    //here is a list of what tailwind can do! I placed it within a class
    const tailWindCssFeatures = [
        { feature: "Responsive Design", description: "Easily create responsive layouts with utility classes." },
        { feature: "Customizable Themes", description: "Define your own color palette, spacing, and more." },
        { feature: "Flexbox and Grid", description: "Utilize Flexbox and Grid for complex layouts." },
        { feature: "Hover and Focus States", description: "Style elements on hover and focus with ease." },
        { feature: "Dark Mode Support", description: "Built-in support for dark mode styling." },
        { feature: "Animations", description: "Create smooth animations with utility classes." },
        { feature: "Typography", description: "Control font sizes, weights, and styles." },
        { feature: "Spacing", description: "Manage margins and padding with precision." },
        { feature: "Borders and Shadows", description: "Add borders and shadows to elements effortlessly." },
        { feature: "Plugins", description: "Extend Tailwind with a variety of plugins for additional functionality." },
        { feature: "Performance", description: "Optimized for performance with tree-shaking to remove unused styles." },
    ]


    return (
        <div className="p-4 bg-blue-500 rounded-lg shadow-lg m-5 w-8/12 mx-auto">
            <h2 className="flex justify-center">Tailwind CSS Features</h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 ">
                {tailWindCssFeatures.map((item, index) => (
                    <li key={index}
                    className="p-2 border-2 m-1 gap-2 shadow-lg bg-green-500 rounded-md "> 
                        <strong>{item.feature}:</strong> {item.description}
                    </li>
                ))}
            </ul>
        </div>
    )
};