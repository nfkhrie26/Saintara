import { Link } from "@inertiajs/react";

export default function ResponsiveNavLink({
    active = false,
    className = "",
    children,
    ...props
}) {
    const { active: _discardedActive, ...restProps } = props;

    return (
        <Link
            {...restProps}
            className={`flex w-full items-start py-2 px-4 ${
                active
                    ? "bg-primary text-black focus:border-primary focus:bg-indigo-100 focus:text-black"
                    : "border-transparent text-gray-600 hover:border-gray-300 hover:bg-gray-50 hover:text-gray-800 focus:border-gray-300 focus:bg-gray-50 focus:text-gray-800"
            } text-base font-medium transition duration-150 ease-in-out focus:outline-none ${className}`}
        >
            {children}
        </Link>
    );
}
