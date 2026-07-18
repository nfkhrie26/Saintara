export default function FormCard({ className = '', children, ...props }) {
    return (
        <div {...props} className={`bg-white mx-auto rounded-3xl ${className}`}>
            {children}
        </div>
    );
}