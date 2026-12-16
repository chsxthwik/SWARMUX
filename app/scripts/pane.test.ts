import { expect, test } from "bun:test";
import { readFile } from "node:fs/promises";

// The folder a pane's header (and the terminals layout's bar and panes) shows: the home folder reads as ~.
const files = ["pane", "terminals-bar", "terminals-pane"];
const sources = await Promise.all(files.map(name => readFile(new URL(`../defaults/mods/${name}/main.js`, import.meta.url), "utf8")));
const folderOf = (source: string, home: string) =>
  new Function("home", `${source.match(/function folder\(cwd\) \{[\s\S]*?\n\}/)![0]}; return folder;`)(() => home) as (cwd: string | null) => string;

for (const [i, name] of files.entries()) {
  test(`${name}: a folder under the home folder reads as ~`, () => {
    const folder = folderOf(sources[i], "/home/ada");
    expect(folder("/home/ada")).toBe("~");
    expect(folder("/home/ada/src/api")).toBe("~/src/api");
    expect(folder("/home/adam/src")).toBe("/home/adam/src");
    expect(folder("/HOME/ada/src")).toBe("/HOME/ada/src");
    expect(folder("/srv/www")).toBe("/srv/www");
    expect(folder(null)).toBe("");
  });

  test(`${name}: Windows paths do too, whichever separator and letter case the shell reports`, () => {
    const folder = folderOf(sources[i], "C:\\Users\\Ada");
    expect(folder("C:\\Users\\Ada")).toBe("~");
    expect(folder("C:\\Users\\Ada\\src\\api")).toBe("~\\src\\api");
    expect(folder("c:\\users\\ada\\src")).toBe("~\\src");
    expect(folder("C:/Users/Ada/src")).toBe("~/src");
    expect(folder("C:\\Users\\Adam\\src")).toBe("C:\\Users\\Adam\\src");
    expect(folder("D:\\work")).toBe("D:\\work");
    // A WSL or SSH pane's folder is not under this computer's home.
    expect(folder("/home/ada/src")).toBe("/home/ada/src");
  });
}
