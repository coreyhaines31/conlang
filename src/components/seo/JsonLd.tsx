// Structured data as a native script tag (not next/script: it is data, not code). Escaping < keeps a
// value like "</script>" from closing the tag early. The CSP does not apply: browsers never execute
// application/ld+json blocks.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
