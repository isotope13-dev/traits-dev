export default function DesignPage() {
  return (
    <p className="mt-16">
      Run the audit against this page before changing it:{' '}
      <code className="g-code-inline">
        eval(await (await fetch(&apos;/design-audit.js&apos;)).text())
      </code>
    </p>
  )
}
