import { cleanup, fireEvent, render, waitFor } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("$lib/tauri/commands", () => ({
  tauriSyncGetStatus: vi.fn().mockResolvedValue({
    enabled: true,
    running: true,
    deviceName: "Laptop",
    shortId: "ab12",
    addresses: ["192.168.1.10"],
    syncImages: true,
    maxImageBytes: 1024,
  }),
  tauriSyncListPeers: vi.fn().mockResolvedValue([
    { id: "a", name: "Desktop", lastAddr: "192.168.1.20:47823", isOnline: true, updateNeeded: null },
    { id: "b", name: "Phone", lastAddr: null, isOnline: false, updateNeeded: null },
  ]),
  tauriSyncListNearby: vi.fn().mockResolvedValue([]),
  tauriSyncGetDownloadDir: vi.fn().mockResolvedValue("/downloads"),
  tauriSyncSetAcceptingPairing: vi.fn().mockResolvedValue(undefined),
  tauriSyncRefreshDevices: vi.fn().mockResolvedValue(undefined),
}));
vi.mock("@tauri-apps/api/event", () => ({ listen: vi.fn(async () => () => {}) }));

import { tauriSyncRefreshDevices } from "$lib/tauri/commands";
import DevicesSection from "../DevicesSection.svelte";

afterEach(cleanup);

describe("DevicesSection connection status", () => {
  it("marks a paired device that is on the network as online", async () => {
    const { findByText } = render(DevicesSection);

    expect(await findByText("● Online")).not.toBeNull();
  });

  it("re-queries the network when Check connection is pressed", async () => {
    const { findByRole } = render(DevicesSection);

    await fireEvent.click(await findByRole("button", { name: "Check connection" }));

    await waitFor(() => expect(tauriSyncRefreshDevices).toHaveBeenCalledWith());
  });
});
