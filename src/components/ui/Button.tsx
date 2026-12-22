type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
};

const styles = {
  primary:
    "bg-gradient-to-r from-accent to-amber text-bg shadow-lg shadow-accent/20 hover:shadow-accent/40 hover:brightness-110",
  outline: "border border-line text-ink hover:border-accent hover:text-accent",
};

export default function Button({ href, children, variant = "primary", external }: ButtonProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${styles[variant]}`}
    >
      {children}
    </a>
  );
}
