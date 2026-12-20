export default function PartnerBanner() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-[11px] uppercase tracking-wider text-zinc-500 text-center mb-3">
          Partner projektu
        </p>
        <a
          href="https://vertexhost.pl/?utm_source=flowflix&utm_medium=banner"
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          aria-label="VertexHost.pl - hosting serwerów Minecraft i botów Discord"
          className="block rounded-2xl overflow-hidden border border-white/10 transition-opacity hover:opacity-95"
        >
          <img
            src="/vertexhost-banner.webp"
            alt="VertexHost.pl - serwery Minecraft i boty Discord na AMD Ryzen 9 9950X"
            className="w-full h-auto block"
            loading="lazy"
          />
        </a>
      </div>
    </section>
  );
}
