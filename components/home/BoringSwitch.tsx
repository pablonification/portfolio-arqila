"use client";

import { useBoringMode } from "./useBoringMode";
import s from "./Boring.module.css";

export default function BoringSwitch() {
  const [boring, setBoring] = useBoringMode();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={boring}
      className={s.switch}
      onClick={() => setBoring(!boring)}
    >
      <span>Boring mode</span>
      <span className={s.track} aria-hidden="true">
        <span className={s.knob} />
      </span>
    </button>
  );
}
