import { parseCookie, stringifySetCookie } from "cookie";

export function parse(str: string): Record<string, string> {
  return (parseCookie(str || "") as any) || {};
}

export function serialize(name: string, val: string, options: any = {}): string {
  return stringifySetCookie({
    name,
    value: val,
    ...options,
  });
}
