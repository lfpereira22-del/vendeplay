import { useNav } from "./router";

export function useRouter() {
  const n = useNav();
  return { push: n.push, replace: n.replace, back: n.back, forward() {}, refresh() {}, prefetch() {} };
}
export function usePathname() {
  return useNav().path.split("?")[0];
}
export function useSearchParams() {
  return new URLSearchParams(useNav().path.split("?")[1] ?? "");
}
export function notFound(): never {
  throw new Error("notFound");
}
