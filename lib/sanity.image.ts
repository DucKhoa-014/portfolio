export function urlFor(source: any) {
  const resolved =
    typeof source === "string"
      ? source
      : source?.url || source?.image || "/project.png";

  const chain = {
    width(_v?: number) {
      return chain;
    },
    height(_v?: number) {
      return chain;
    },
    blur(_v?: number) {
      return chain;
    },
    quality(_v?: number) {
      return chain;
    },
    auto(_v?: string) {
      return chain;
    },
    fit(_v?: string) {
      return chain;
    },
    url() {
      return resolved;
    },
  };

  return chain;
}
