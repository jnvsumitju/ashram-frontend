// Renders admin-authored HTML. Content is trusted: only authenticated admins
// can create pages and teachings, so dangerouslySetInnerHTML is acceptable here.
export default function RichText({ html }: { html: string }) {
  return (
    <div
      className="space-y-4 leading-relaxed text-stone-700 [&_a]:text-saffron-700 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-saffron-200 [&_blockquote]:pl-4 [&_blockquote]:italic [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-stone-800 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-stone-800 [&_img]:rounded-lg [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
