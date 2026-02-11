import Script from "next/script"

export default function Page() {
  return (
    <>
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="lazyOnload"
      />

      <iframe
        src="https://tally.so/embed/Y5W4WN?dynamicHeight=1"
        style={{
          width: "100vw",
          height: "100vh",
          border: "none",
        }}
        title="Pendaftaran Daycare"
      />
    </>
  )
}
