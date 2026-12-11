import type { ReactNode } from "react";

type FigmaSelectProps = {
  children: ReactNode;
};

const COLOR = "#0d99ff";

const corners = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -left-1",
  "-bottom-1 -right-1",
];

export default function FigmaSelect({ children }: FigmaSelectProps) {
  return (
    <span
      className="relative mx-1 inline-block px-2 font-serif italic leading-[1.3]"
      style={{
        outline: `1.5px solid ${COLOR}`,
        backgroundColor: `${COLOR}14`,
      }}
    >
      {children}
      {corners.map((pos) => (
        <i
          key={pos}
          className={`absolute h-[7px] w-[7px] border-[1.5px] bg-white ${pos}`}
          style={{ borderColor: COLOR }}
        />
      ))}
    </span>
  );
}