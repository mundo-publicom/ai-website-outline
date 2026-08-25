import { Separator } from "@/components/ui/separator";

const PAGES = [
  "Home",
  "Services",
  "Pricing",
  "About",
  "Gallery",
  "Contact / Location",
  "Book Appointment",
];

const FEATURES = [
  "Click-to-call",
  "Google Maps",
  "Appointment booking",
  "WhatsApp messaging",
  "Service pricing",
  "Photo gallery",
  "Mobile-first design",
  "Customer reviews",
];

export function ExampleSection() {
  return (
    <section id="example" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-xl">
        <h2 className="text-balance font-heading text-3xl font-semibold sm:text-4xl">
          Here&rsquo;s what a barber shop gets
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          One paragraph about the business is enough for us to plan the whole site.
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-card sm:mt-14">
        <div className="grid gap-0 sm:grid-cols-[0.9fr_1.1fr]">
          <div className="border-b border-border p-6 sm:border-r sm:border-b-0 sm:p-8">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              What the merchant typed
            </p>
            <dl className="mt-5 space-y-4">
              {[
                ["Business name", "Fresh Cuts Barber Shop"],
                ["Business type", "Barber Shop"],
                [
                  "Description",
                  "Neighborhood barber shop offering haircuts, beard trims, fades, and grooming services.",
                ],
                ["Location", "Miami, Florida"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-pretty text-sm leading-relaxed">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-canvas p-6 sm:p-8">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              What we recommend
            </p>

            <p className="mt-5 font-heading text-xl leading-snug font-semibold text-balance">
              &ldquo;Fresh cuts. Clean fades. Your neighborhood barber.&rdquo;
            </p>

            <Separator className="my-6" />

            <p className="text-xs font-medium text-muted-foreground">Pages</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {PAGES.map((page) => (
                <span
                  key={page}
                  className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium"
                >
                  {page}
                </span>
              ))}
            </div>

            <p className="mt-6 text-xs font-medium text-muted-foreground">Features</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {FEATURES.map((feature) => (
                <span
                  key={feature}
                  className="rounded-lg border border-border/60 bg-card/60 px-2.5 py-1.5 text-xs text-muted-foreground"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
