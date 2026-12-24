// Alex Rivera is a fictional persona. Everything here is invented.

export const projects = [
  { id: 'nebula', name: 'Nebula Pay', year: 2026, text: 'A payments dashboard that shows money arriving as it arrives. Transfers stream in over WebSockets and reach the screen in under 50 milliseconds.', tools: ['React', 'TypeScript', 'Go', 'Kafka', 'PostgreSQL'], alt: 'Coins travel along curved tracks from senders to receivers while a total counts up.' },
  { id: 'codeflow', name: 'Codeflow', year: 2025, text: 'A code editor for two or twenty people. Everyone types in the same file at once, and edits made offline merge cleanly when they reconnect.', tools: ['TypeScript', 'Rust', 'WebAssembly', 'Redis'], alt: 'Two people, Inês and Tom, type into the same file at the same time.' },
  { id: 'orbit', name: 'Orbit Analytics', year: 2025, text: 'Product analytics that never stores who you are. It counts four billion events a day and answers questions about them in a second or two.', tools: ['Next.js', 'TypeScript', 'ClickHouse', 'Kubernetes'], alt: 'A week of traffic drawn as dots that grow at busy hours. The busiest hour is yellow.' },
  { id: 'sentinel', name: 'Sentinel', year: 2024, text: 'A gateway that checks every request before it reaches your servers. It learns what normal traffic looks like and turns away the rest.', tools: ['Go', 'eBPF', 'React', 'Terraform', 'AWS'], alt: 'Round requests pass through a wall. Red square ones bounce off it.' },
  { id: 'circuit', name: 'Circuit Lab', year: 2023, text: 'An electronics bench in the browser. Students wire up a circuit, close the switch and watch the current move, with nothing to burn out.', tools: ['WebGL', 'React', 'Node.js', 'PostgreSQL'], alt: 'A circuit with a battery, a switch and a lamp. Current flows while the switch is closed.' },
]

export const tools = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Go', 'Rust', 'PostgreSQL', 'Redis', 'Kafka', 'ClickHouse', 'Kubernetes', 'Terraform', 'AWS', 'WebGL', 'WebAssembly', 'eBPF']
  .map((name) => ({ name, usedIn: projects.filter((p) => p.tools.includes(name)).map((p) => p.name) }))

export const FIRST_YEAR = 2018
export const THIS_YEAR = 2026
export const jobs = [
  { role: 'Staff engineer', company: 'Stellar Labs', from: 2024, to: 2026, now: true, text: 'Leads a platform team of 14. Rebuilt the rendering pipeline and cut load time by 63% for the slowest visitors.', points: ['Designed the billing system around an event log', 'Moved six apps to one design system', 'Mentored nine engineers to senior'] },
  { role: 'Senior engineer', company: 'Flux Finance', from: 2021, to: 2024, text: 'Owned the live trading screen and the streaming service behind it, used by two million people a day.', points: ['Built a WebSocket service that holds 400,000 open connections', 'Redesigned the app for phones first', 'Led the on-call rota for core services'] },
  { role: 'Software engineer', company: 'Pixelforge', from: 2019, to: 2021, text: 'Worked across the stack on a design tool that agencies use together.', points: ['Added live cursors and shared editing', 'Wrote the plugin API and its docs', 'Cut the download size by 48%'] },
  { role: 'Junior developer', company: 'Startup Garage', from: 2018, to: 2019, text: 'Did a bit of everything: screens, APIs, builds and, now and then, the coffee machine.', points: ['Launched three first versions in 12 months', 'Set up the first automated builds', 'Learned to love tests'] },
]
