// Lance Vitest en corrigeant un piège Windows : si le dossier courant
// commence par « c:\ » en minuscule (terminal VS Code), Vitest charge
// deux copies de lui-même et chaque test plante avec
// « Cannot read properties of undefined (reading 'config') ».
import { spawnSync } from 'node:child_process';

const cwd = process.cwd().replace(/^[a-z]:/, (d) => d.toUpperCase());
const { status } = spawnSync('npx', ['vitest', ...process.argv.slice(2)], {
  cwd,
  stdio: 'inherit',
  shell: true,
});
process.exit(status ?? 1);
