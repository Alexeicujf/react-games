interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  value: string;
  onChange: (value: string) => void;
}

export const Input = ({ value, onChange, ...props }: InputProps) => {
  return (
    <input
      type="text"
      {...props}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};
