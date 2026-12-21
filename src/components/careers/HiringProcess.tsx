import { FileText, Users, Video, CheckCircle, Briefcase } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Application Review",
    description: "Submit your application and our team will review your qualifications within 3–5 business days.",
    duration: "3–5 days",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Video,
    title: "Initial Screening",
    description: "A 30-minute video call with our HR team to discuss your background and career goals.",
    duration: "30 mins",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Users,
    title: "Technical Interview",
    description: "Meet with the team lead for a technical discussion and problem-solving session.",
    duration: "1–2 hours",
    color: "from-primary to-primary/70",
  },
  {
    icon: Briefcase,
    title: "Culture Fit",
    description: "Final interview with leadership to ensure alignment with our values and vision.",
    duration: "45 mins",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: CheckCircle,
    title: "Offer & Onboarding",
    description: "Receive your offer and begin our comprehensive onboarding program.",
    duration: "1–2 weeks",
    color: "from-orange-500 to-red-500",
  },
];

const HiringProcess = () => {
  return (
    <section className="py-20 lg:py-28 gradient-subtle overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            Our Process
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How We Hire
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transparent, efficient, and respectful of your time — here's exactly what to expect when you apply.
          </p>
        </div>

        {/* Steps — equal-height columns; duration pills share one baseline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connecting line through icon centers (desktop): icon is h-14 → mid at 1.75rem */}
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-border to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-4 items-stretch">
            {steps.map((step, index) => (
              <div key={step.title} className="relative group h-full">
                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden absolute left-[27px] top-14 w-px h-[calc(100%-3.5rem+1.5rem)] bg-gradient-to-b from-border to-transparent" />
                )}

                <div className="flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center h-full">
                  {/* Icon wrapper */}
                  <div className="relative flex-shrink-0 lg:mb-6">
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />

                    <div className={`absolute -top-2 -right-2 z-10 w-6 h-6 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
                      {index + 1}
                    </div>

                    <div className="relative z-[1] w-14 h-14 rounded-2xl bg-card border-2 border-border group-hover:border-primary/40 flex items-center justify-center transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/10">
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                      <step.icon className="w-6 h-6 text-primary relative z-10 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Content — grows so duration pills align across the row */}
                  <div className="flex-1 flex flex-col lg:px-2 min-h-0 w-full">
                    <h3 className="font-display font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3 lg:flex-1">
                      {step.description}
                    </p>
                    <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${step.color} text-white shadow-sm mt-auto self-start lg:self-center`}>
                      {step.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-muted-foreground mt-12 max-w-lg mx-auto">
          We move as fast as you do. Total time from application to offer is typically{' '}
          <span className="text-foreground font-medium">2–4 weeks</span>.
        </p>
      </div>
    </section>
  );
};

export default HiringProcess;
