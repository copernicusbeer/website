import seededRandom from '@/app/_product/graphics/seededRandom';

const count = 685;

const step = 1 / 60;

const support = 0.213;

const clamp = (v: number, l: number, h: number) => Math.max(l, Math.min(v, h));

/**
 * Cache the particle positions so reverse scrolling repeats the same flow.
 *
 * @returns A sampler for the current fraction of the eruption.
 */
const foamFlow = () => {
  const rand = seededRandom(5);

  const particles = Array.from({ length: count }, (_, i) => {
    const a = i * 2.399963,
      r = Math.sqrt(rand()) * 0.207;

    return {
      x: r * Math.sin(a),
      z: r * Math.cos(a),
      y: -0.135 - rand() * 0.08,
      vx: 0.39 * Math.sin(a) - 0.26,
      vz: 0.42 * Math.cos(a) + 0.48,
      vy: 2.85 + rand() * 0.75,
      radius: 0.069 + rand() * 0.028,
      px: 0,
      py: 0,
      pz: 0,
      density: 0,
      near: 0
    };
  });

  const buckets = new Map<number, number[]>();
  const pairs = new Float32Array(count * 48 * 6);
  let active = 0,
    frame = 0;

  const advance = () => {
    frame++;
    const time = frame * step;
    const emitted = Math.floor(
      count * (1 - Math.pow(Math.max(0, 1 - time / 1.9), 1.25))
    );

    while (active < emitted) {
      const p = particles[active++];
      p.vy *= Math.max(0.4, 1 - 0.42 * time);
      p.vx += 0.31 * Math.sin(time * 8);
    }

    buckets.clear();
    let end = 0;
    for (let i = 0; i < active; i++) {
      const p = particles[i];
      p.px = p.x;
      p.py = p.y;
      p.pz = p.z;
      p.density = p.near = 0;
      p.vy -= step * 5.2;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.z += p.vz * step;
      const key =
        Math.floor(p.x / support) +
        64 * Math.floor(p.y / support) +
        4096 * Math.floor(p.z / support);

      for (let a = -1; a <= 1; a++)
        for (let b = -1; b <= 1; b++)
          for (let c = -1; c <= 1; c++) {
            const bucket = buckets.get(key + a + b * 64 + c * 4096);

            if (!bucket) continue;

            for (const j of bucket) {
              const o = particles[j],
                x = o.x - p.x,
                y = o.y - p.y,
                z = o.z - p.z;

              const d2 = x * x + y * y + z * z;

              if (d2 >= support * support || d2 < 0.0000001) continue;

              const d = Math.sqrt(d2),
                f = 1 - d / support;

              p.density += f * f;
              o.density += f * f;
              p.near += f * f * f;
              o.near += f * f * f;
              pairs[end++] = i;
              pairs[end++] = j;
              pairs[end++] = x / d;
              pairs[end++] = y / d;
              pairs[end++] = z / d;
              pairs[end++] = f;
            }
          }

      const cell = buckets.get(key);

      if (cell) cell.push(i);
      else buckets.set(key, [i]);
    }

    for (let k = 0; k < end; k += 6) {
      const p = particles[pairs[k]],
        o = particles[pairs[k + 1]],
        f = pairs[k + 5];

      const pressure =
        0.0013 * (p.density + o.density - 5.3) * f +
        0.00175 * (p.near + o.near) * f * f;

      const viscosity = 0.00074 * f;
      const dx = pressure * pairs[k + 2] + viscosity * (p.vx - o.vx);
      const dy = pressure * pairs[k + 3] + viscosity * (p.vy - o.vy);
      const dz = pressure * pairs[k + 4] + viscosity * (p.vz - o.vz);
      p.x -= dx;
      p.y -= dy;
      p.z -= dz;
      o.x += dx;
      o.y += dy;
      o.z += dz;
    }

    for (let i = 0; i < active; i++) {
      const p = particles[i];
      const r = Math.hypot(p.x, p.z) || 0.001;
      let drag = 0.977;

      if (p.y < 0.07) {
        if (r < 0.295 && p.py < 0.02) {
          const factor = Math.min(1, 0.238 / r);
          p.x *= factor;
          p.z *= factor;
          p.y = Math.max(p.y, p.py + step * Math.max(0.13, 1.65 - time * 0.71));
        } else if (r < 0.477 && p.py >= -0.04) {
          p.y = Math.max(0.052, p.y);
          p.x *= 1.003;
          p.z *= 1.003;
          drag = 0.89;
        } else {
          const neck =
            0.45 +
            0.036 * Math.max(0, -p.y - 0.42) +
            0.026 * Math.exp(-((p.y + 0.39) ** 2) / 0.008);

          const wet = clamp(1 - (r - neck) / 0.29, 0, 1);
          const factor = Math.max(neck / r, 1 - 0.012 * wet);
          p.x *= factor;
          p.z *= factor;
          const angle = Math.atan2(p.x, p.z);
          const rivulet = Math.exp(-(((angle + 0.38) / 0.245) ** 2));
          drag =
            0.972 -
            wet *
              (0.099 +
                0.079 * Math.sin(angle * 4) +
                0.09 * clamp(time - 1.1, 0, 1)) +
            0.046 * rivulet;
        }
      }

      p.vx = clamp(((p.x - p.px) * drag) / step, -3, 3);
      p.vy = clamp(((p.y - p.py) * drag) / step, -4, 3.8);
      p.vz = clamp(((p.z - p.pz) * drag) / step, -3, 3);
    }
  };

  const snapshots = [new Float32Array(0)];

  return (progress: number) => {
    const target = Math.round(progress * 150);
    while (frame < target) {
      advance();
      const sample = new Float32Array(active * 4);
      for (let i = 0; i < active; i++) {
        const p = particles[i];
        sample[i * 4] = p.x;
        sample[i * 4 + 1] = p.y;
        sample[i * 4 + 2] = p.z;
        sample[i * 4 + 3] = p.radius;
      }

      snapshots.push(sample);
    }

    return snapshots[target];
  };
};

export default foamFlow;
