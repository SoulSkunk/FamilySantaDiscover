import { jouer } from "./son";

let dernier = 0;
/** Un aboiement de chihuahua au hasard, jamais deux fois le même de suite. */
export function aboyer() {
  dernier = ((dernier + Math.floor(Math.random() * 3)) % 4) + 1;
  return jouer(`chihuahua-${dernier}`);
}
