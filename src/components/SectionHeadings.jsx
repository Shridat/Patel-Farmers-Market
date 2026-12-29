const SectionHeading = ({
  subtitle,
  title,
  description,
  align = "center",
  dark = false,
}) => {
  return (
    <div
      className={`mb-12 max-w-3xl ${
        align === "center"
          ? "mx-auto text-center"
          : "text-left"
      }`}
    >
      {subtitle && (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${
            dark ? "text-harvest" : "text-leaf"
          }`}
        >
          {subtitle}
        </p>
      )}

      <h2
        className={`font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-forest"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? "text-white/75" : "text-ink/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;