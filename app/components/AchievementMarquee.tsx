const achievements = [
  { src: "/achievements/3.jpeg", alt: "Achievement certificate 1" },
  { src: "/achievements/4.jpeg", alt: "Achievement certificate 2" },
  { src: "/achievements/5.jpeg", alt: "Achievement certificate 3" },
  { src: "/achievements/6.jpeg", alt: "Achievement certificate 4" },
  { src: "/achievements/7.jpeg", alt: "Achievement certificate 5" },
  { src: "/achievements/11.jpeg", alt: "3rd Place, Smart Kopargaon Hackathon" },
  { src: "/achievements/12.jpeg", alt: "Consolation Prize, Engineers' Day and National Concrete Day" },
];

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="am-group" aria-hidden={hidden || undefined}>
      {achievements.map((item) => (
        <a
          key={`${item.src}-${hidden ? "b" : "a"}`}
          className="am-card"
          href={item.src}
          target="_blank"
          rel="noreferrer"
          tabIndex={hidden ? -1 : 0}
        >
          <img src={item.src} alt={hidden ? "" : item.alt} loading="lazy" />
        </a>
      ))}
    </div>
  );
}

export default function AchievementMarquee() {
  return (
    <div className="am-root" aria-label="Achievement photos">
      <div className="am-track">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}