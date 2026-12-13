interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  className?: string;
}

export default function Button({
  children,
  type = "button",
  className = "",
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-800 ${className}`}
    >
      {children}
    </button>
  );
}