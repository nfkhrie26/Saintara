export default function DropdownTes({ 
    options = [], 
    className, 
    ...props }) {
    return (
        <select
            {...props}
            className={`w-full rounded-md ${className || ''}`}
            defaultValue={options[0]}
        >
            <option value="" disabled hidden>
                {options[0]}
            </option>
            {options.slice(1).map((opt, i) => (
                <option 
                    key={i} 
                    value={opt} >
                    {opt}
                </option>
            ))}
        </select>
    );
}
