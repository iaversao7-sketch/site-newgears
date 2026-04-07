import { GlassEffect } from "../liquid-glass";

function RobotDockItem({ app, isActive }) {
  return (
    <div className="flex min-w-[4.1rem] flex-col items-center gap-1.25 text-center">
      <div
        className={`relative flex h-[2.8rem] w-[2.8rem] items-center justify-center rounded-[0.9rem] border transition duration-300 ${
          isActive
            ? "border-cyan-200/36 bg-[linear-gradient(180deg,rgba(13,16,24,0.98),rgba(8,10,16,0.98))] shadow-[0_0_0_1px_rgba(146,227,255,0.18),0_16px_32px_rgba(27,78,113,0.24)]"
            : "border-white/8 bg-[linear-gradient(180deg,rgba(10,12,18,0.96),rgba(6,8,12,0.94))] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
        }`}
      >
        {app.icon ? (
          <div className={app.iconWrapperClassName ?? "h-[2rem] w-[2rem] overflow-hidden rounded-[0.7rem]"}>
            <img
              src={app.icon}
              alt={app.label}
              className={app.iconClassName ?? "h-full w-full object-cover"}
              style={app.iconStyle}
            />
          </div>
        ) : (
          <span
            className={`text-[0.72rem] uppercase tracking-[0.22em] transition duration-300 ${
              isActive ? "text-cyan-100" : "text-white/58"
            }`}
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            {app.short}
          </span>
        )}
        {isActive ? (
          <span className="pointer-events-none absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-[linear-gradient(90deg,rgba(110,226,255,0),rgba(110,226,255,0.92),rgba(181,151,255,0))]" />
        ) : null}
      </div>
      <span
        className={`text-[0.54rem] uppercase tracking-[0.18em] transition duration-300 ${
          isActive ? "text-white/88" : "text-white/34"
        }`}
        style={{ fontFamily: "'IBM Plex Mono', monospace" }}
      >
        {app.label}
      </span>
    </div>
  );
}

export default function RobotDock({ apps, activeId, className = "" }) {
  return (
    <GlassEffect
      data-robot-dock
      className={`mx-auto w-fit rounded-[1.35rem] border border-white/10 px-2.5 py-1.5 ${className}`}
      style={{
        background:
          "linear-gradient(180deg, rgba(16, 19, 29, 0.42), rgba(10, 12, 18, 0.26))",
      }}
    >
      <div className="flex items-end justify-center gap-1.5 rounded-[1.15rem] px-0.5 sm:gap-2">
        {apps.map((app) => (
          <RobotDockItem key={app.id} app={app} isActive={app.id === activeId} />
        ))}
      </div>
    </GlassEffect>
  );
}
