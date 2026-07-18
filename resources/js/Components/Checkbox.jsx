export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-primary text-primary shadow-sm focus:primary ' +
                className
            }
        />
    );
}
