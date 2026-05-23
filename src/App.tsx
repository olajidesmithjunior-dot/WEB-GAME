/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameProvider } from "./context/GameContext";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <GameProvider>
      <Dashboard />
    </GameProvider>
  );
}
