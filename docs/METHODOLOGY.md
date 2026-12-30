# Methodology

Relay Protocol was scoped around the Category 3 live-event booth: visitors have limited time, may arrive in pairs or alone, and need to understand the game immediately.

The design starts with asymmetric information: one person sees the route while another sees the execution board. This creates a natural social interaction and gives spectators a simple story to follow. A solo memory mode provides an alternative for visitors without a partner.

The game engine is deterministic and independent of UI rendering. It owns route generation, scoring and grading. The browser layer handles timing, input and animation. Local storage persists the leaderboard only on the current browser. The result report is generated on-device.

The interface uses original typography, geometric signal glyphs, dark high-contrast surfaces and restrained cyan/violet accents. It avoids sponsor and game-publisher assets.