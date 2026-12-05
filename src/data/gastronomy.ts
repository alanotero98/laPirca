const directory = "/images/gastronomy/";
const availableAssets = new Set(Object.keys(import.meta.glob("/public/images/gastronomy/*.{jpg,svg}", { query: "?url" })));
const publicAsset = (name: string) => {
  const src = `${directory}${name}`;
  return availableAssets.has(`/public${src}`) ? src : undefined;
};

export const gastronomyPhoto = "/images/menu.png";

export const gastronomyDecorations = [
  { position: "fork", src: publicAsset("fork.svg") },
  { position: "wine-glass", src: publicAsset("wine-glass.svg") },
  { position: "leaves", src: publicAsset("leaves.svg") },
];
