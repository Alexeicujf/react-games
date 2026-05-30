interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const Button = ({ onClick, ...props }: ButtonProps) => {
  return <button onClick={onClick} {...props}></button>;
};
