import styles from "./StarryNight.module.css";

// Seeded so the server and client always render the same sky.
function seededRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const random = seededRandom(20220801);

const stars = Array.from({ length: 170 }, (_, id) => ({
  id,
  top: random() * 100,
  left: random() * 100,
  size: random() * 2.5 + 0.5,
  delay: random() * 6,
  duration: random() * 3 + 2,
  opacity: random() * 0.7 + 0.3,
}));

const shootingStars = Array.from({ length: 5 }, (_, id) => ({
  id,
  top: random() * 40 + 5,
  left: random() * 60 + 12,
  delay: id * 4 + random() * 3,
}));

// Negative delays start the clouds partway across. `rest` is where they sit with reduced motion.
const clouds = [
  { top: 14, rest: 8, scale: 1.1, duration: 150, delay: -30 },
  { top: 30, rest: 70, scale: 0.7, duration: 190, delay: -130 },
  { top: 52, rest: 2, scale: 0.85, duration: 170, delay: -10 },
  { top: 68, rest: 82, scale: 1.2, duration: 210, delay: -165 },
  { top: 84, rest: 35, scale: 0.65, duration: 160, delay: -75 },
];

/** Fixed sky that sits behind the whole page. */
export default function StarryNight() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <div className={styles.sky} />
      <div className={styles.skyGlow} />

      {stars.map((s) => (
        <div
          key={s.id}
          className={styles.star}
          style={
            {
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
              "--opacity": s.opacity,
            } as React.CSSProperties
          }
        />
      ))}

      {shootingStars.map((s) => (
        <div
          key={s.id}
          className={styles.shootingStar}
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      <div className={styles.milkyWay} />

      {/* day sky, fades in over the night */}
      <div className={styles.day}>
        {clouds.map((cloud) => (
          <div
            key={cloud.top}
            className={styles.cloud}
            style={
              {
                top: `${cloud.top}%`,
                "--rest": `${cloud.rest}%`,
                "--scale": cloud.scale,
                animationDuration: `${cloud.duration}s`,
                animationDelay: `${cloud.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
