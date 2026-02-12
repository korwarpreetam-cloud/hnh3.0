import React from 'react';

const AnimatedButton = ({
    children,
    onClick,
    className = '',
    variant = 'primary', // 'primary', 'secondary', 'outline'
    type = 'button'
}) => {
    const baseStyles = "group relative px-10 py-5 overflow-hidden rounded-full border border-black/10 dark:border-white/20 text-black dark:text-white font-bold tracking-widest text-[11px] uppercase transition-all duration-500 shadow-xl dark:shadow-2xl";

    const variantStyles = {
        primary: "bg-[#86b973] dark:bg-[#b5e7a0] text-black border-transparent",
        secondary: "bg-black/5 dark:bg-white/10 backdrop-blur-md border-black/10 dark:border-white/20 text-black dark:text-white hover:border-[#86b973] dark:hover:border-[#b5e7a0]",
        outline: "bg-transparent border-black/20 dark:border-white/20 text-black dark:text-white hover:border-[#86b973] dark:hover:border-[#b5e7a0]"
    };

    const textStyles = {
        primary: "group-hover:text-white dark:group-hover:text-black",
        secondary: "group-hover:text-white dark:group-hover:text-black",
        outline: "group-hover:text-white dark:group-hover:text-black"
    };

    const bgStyles = {
        primary: "bg-black dark:bg-white",
        secondary: "bg-[#86b973] dark:bg-[#b5e7a0]",
        outline: "bg-[#86b973] dark:bg-[#b5e7a0]"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            className={`${baseStyles} ${variantStyles[variant]} ${className}`}
        >
            <span className={`relative z-10 transition-colors duration-500 ${textStyles[variant]}`}>
                {children}
            </span>
            <div className={`absolute inset-0 ${bgStyles[variant]} translate-y-full group-hover:translate-y-0 transition-transform duration-500`}></div>
        </button>
    );
};

export default AnimatedButton;
