"use client"

/** Button renders a plain <a> for href; this adds the download attribute it does not expose. */
export function DownloadLink(props: React.ComponentPropsWithoutRef<"a">) {
  return <a {...props} download />
}
