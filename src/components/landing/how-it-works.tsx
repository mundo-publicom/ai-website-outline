import { MessageSquareText, PhoneCall, Sparkles } from "lucide-react";

const STEPS = [
  {
    icon: MessageSquareText,
    title: "Tell us about your business",
    body: "Your name, what you do, and where you are. A few short questions — nothing technical.",
  },
  {
    icon: Sparkles,
    title: "We work out what you need",
    body: "We look at your business type, anything you already have online, and what you want to achieve.",
  },
  {
    icon: PhoneCall,
    title: "We get back to you",
    body: "Leave us your name, email and phone. A person reviews it and comes back to you with the way forward.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative z-10 -mt-8 rounded-t-[2rem] border-b border-border/70 bg-canvas"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-xl">
          <h2 className="text-balance font-heading text-3xl font-semibold sm:text-4xl">
            You describe the business. We handle the rest.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            You should never have to know what kind of website you need. That&rsquo;s
            our job.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-3 sm:gap-10">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-primary">
                  <step.icon className="size-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
