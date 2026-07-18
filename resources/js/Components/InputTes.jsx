export default function InputTes({ 
  width="w-full sm:w-[49%]"
  ,  ...props }) {
  return (
    <input type="text"
      {...props}
      className={`border border-primary rounded-md p-2 ${width}`}
    />
  );
}
