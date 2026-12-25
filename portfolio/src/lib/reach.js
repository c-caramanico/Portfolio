// Works out how to bend the arm so the spot you grabbed stays under the pointer.
import { at } from './solids';
import { armFrames } from './machines';

export const LIMITS = { base: [-90, 90], shoulder: [-50, 45], elbow: [0, 105], grip: [0, 100] };

const JOINTS = { upper: ['base', 'shoulder'], fore: ['base', 'shoulder', 'elbow'] };
const STEPS = 8;
const MAX_TURN = 3; // degrees per step

export const clamp = (joint, value) => Math.min(LIMITS[joint][1], Math.max(LIMITS[joint][0], value));

// A point in the room, measured from the link it sits on.
export const onLink = (pose, link, point) => {
  const m = armFrames(pose)[link];
  const d = [point[0] - m[3], point[1] - m[7], point[2] - m[11]];
  return [0, 1, 2].map((k) => m[k] * d[0] + m[k + 4] * d[1] + m[k + 8] * d[2]);
};

// Damped least squares: small joint moves that bring the spot closer to the target on screen.
export const reach = (start, link, spot, target, flat) => {
  const miss = (pose) => {
    const [x, y] = flat(at(armFrames(pose)[link], spot));
    return [target[0] - x, target[1] - y];
  };
  let pose = start;
  let error = miss(pose);
  let damping = 1;

  for (let i = 0; i < STEPS && Math.hypot(...error) > 0.1; i++) {
    let joints = JOINTS[link];
    let next = pose;
    // A joint already at its limit drops out, and the others share the work.
    for (;;) {
      const slopes = joints.map((joint) => {
        const moved = miss({ ...pose, [joint]: pose[joint] + 0.5 });
        return [(error[0] - moved[0]) * 2, (error[1] - moved[1]) * 2];
      });
      const sum = (f) => slopes.reduce((total, s) => total + f(s), 0);
      const a = sum((s) => s[0] * s[0]) + damping;
      const b = sum((s) => s[0] * s[1]);
      const c = sum((s) => s[1] * s[1]) + damping;
      const det = a * c - b * b;
      const u = (c * error[0] - b * error[1]) / det;
      const v = (a * error[1] - b * error[0]) / det;
      const turns = slopes.map((s) => s[0] * u + s[1] * v);
      const scale = Math.min(1, MAX_TURN / Math.max(...turns.map(Math.abs), 1e-9));
      const free = joints.filter((joint, k) => clamp(joint, pose[joint] + Math.sign(turns[k]) * 1e-6) !== pose[joint]);
      if (free.length === joints.length) {
        next = { ...pose };
        joints.forEach((joint, k) => {
          next[joint] = clamp(joint, pose[joint] + turns[k] * scale);
        });
        break;
      }
      if (!free.length) return pose;
      joints = free;
    }
    const left = miss(next);
    if (Math.hypot(...left) < Math.hypot(...error)) {
      pose = next;
      error = left;
      damping = Math.max(0.5, damping / 3);
    } else {
      damping *= 8;
    }
  }
  return pose;
};
