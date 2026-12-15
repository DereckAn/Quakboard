import { cleanup, fireEvent, render } from "@testing-library/svelte";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("$lib/tauri/commands", () => ({ tauriWriteToClipboard: vi.fn() }));
vi.mock("@tauri-apps/plugin-opener", () => ({ revealItemInDir: vi.fn() }));

import { revealItemInDir } from "@tauri-apps/plugin-opener";

import type { ClipboardItem } from "$lib/types";
import ItemInfo from "../ItemInfo.svelte";

function item(overrides: Partial<ClipboardItem>): ClipboardItem {
  return {
    id: "item-1",
    contentType: "image",
    contentText: "photo.png",
    contentMetadata: { source: "clipboard" },
    sourceApp: null,
    codeLanguage: null,
    fileUrl: "/data/quakboard/images/abc.png",
    fileName: "abc.png",
    fileSizeBytes: 2048,
    fileMimeType: "image/png",
    isFavorite: false,
    isSnippet: false,
    snippetName: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  } as ClipboardItem;
}

afterEach(cleanup);

describe("ItemInfo location", () => {
  it("shows where a copied image is saved", () => {
    const { getByTitle } = render(ItemInfo, { item: item({}) });

    expect(getByTitle("/data/quakboard/images/abc.png")).not.toBeNull();
  });

  it("reveals the image in its folder", async () => {
    const { getByRole } = render(ItemInfo, { item: item({}) });

    await fireEvent.click(getByRole("button", { name: "Show in folder" }));

    expect(revealItemInDir).toHaveBeenCalledWith("/data/quakboard/images/abc.png");
  });

  it("shows no location for text items", () => {
    const { queryByRole } = render(ItemInfo, {
      item: item({ contentType: "text", fileUrl: null }),
    });

    expect(queryByRole("button", { name: "Show in folder" })).toBeNull();
  });
});
