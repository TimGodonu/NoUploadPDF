const steps = [
  { title: "Choose a PDF", description: "Select a file from your computer." },
  { title: "Your browser does the work", description: "Your file stays on your device." },
  { title: "Download the result", description: "Save your finished file when it’s ready." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-heading" className="mb-12">
      <h2 id="how-it-works-heading" className="mb-4 text-2xl font-bold tracking-tight text-slate-900">
        How it works
      </h2>
      <ol className="grid gap-3 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-semibold text-teal-700">
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-slate-900">{step.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
