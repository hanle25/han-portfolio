import CountUp from "@/components/CountUp";

// Renders text where [[...]] marks a key number: it is highlighted and
// counts up when scrolled into view. Everything else is plain text.
export default function RichText({ text }: { text: string }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, index) =>
    index % 2 === 0 ? (
      part
    ) : (
      <Metric key={index} value={part} />
    ),
  );
}

export function Metric({ value }: { value: string }) {
  return (
    <strong className="font-bold text-accent">
      <CountUp text={value} />
    </strong>
  );
}
