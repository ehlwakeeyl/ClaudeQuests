import { FadeInText } from "@/components/ui/AnimatedText";

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-navy-200 px-6 py-10 text-center md:px-12">
      <FadeInText
        as="p"
        text="Our Next Chapter · Paid for by the people who believe in it"
        className="font-body text-xs uppercase tracking-widest text-ivory/40"
      />
    </footer>
  );
}
