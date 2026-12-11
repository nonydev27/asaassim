type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
};

const styles = {
  primary: "bg-accent text-bg hover:bg-accent/90",
  outline: "border border-line text-ink hover:border-accent hover:text-accent",
};

export default function Button({ href, children, variant = "primary", external }: ButtonProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${styles[variant]}`}
    >
      {children}
    </a>
  );
}
