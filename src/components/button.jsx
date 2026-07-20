export default function Button({ children ,className = "", ...props}) {
    return (
    <button 

    className = {`
        px-6
        py-3
        rounded-full
        bg-violet-600
        hover:bg-violet-700
        transition-all
        duration-300
        font-semibold
        ${className}
    `}
    {...props}
    >{children}</button>
);
}