type TerminalLineProps = {
  command: string;
  output: string;
};

export default function TerminalLine({ command, output }: TerminalLineProps) {
  return (
    <div>
      <p>
        <span className="text-leaf">$</span> {command}
      </p>
      <p className="text-muted">{output}</p>
    </div>
  );
}
