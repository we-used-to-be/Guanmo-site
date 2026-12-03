import { githubUrl } from "./site-links";

function readLatestRelease(value: string) {
  let release: unknown;
  try {
    release = JSON.parse(value);
  } catch {
    return;
  }

  if (
    !release || typeof release !== "object"
    || !("tag" in release) || typeof release.tag !== "string" || !/^v\d+\.\d+\.\d+$/.test(release.tag)
    || !("assets" in release) || !Array.isArray(release.assets)
  ) return;

  const assetRoot = `${githubUrl}/releases/download/${release.tag}/`;
  const windowsAssets = release.assets.filter((url): url is string => (
    typeof url === "string" && url.startsWith(assetRoot) && /^[\w.%+-]*x64[\w.%+-]*\.(exe|msi|zip)$/i.test(url.slice(assetRoot.length))
  ));

  return {
    version: release.tag.slice(1),
    notesUrl: `${githubUrl}/releases/tag/${release.tag}`,
    installerUrl: windowsAssets.find((url) => /\.exe$/i.test(url)),
    msiUrl: windowsAssets.find((url) => /\.msi$/i.test(url)),
    portableUrl: windowsAssets.find((url) => /portable.*\.zip$/i.test(url)),
  };
}

export const latestRelease = readLatestRelease(process.env.GUANMO_RELEASE ?? "");
