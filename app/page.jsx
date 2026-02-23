import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Tracing an image's origin</h1>
      <p>A research-guide page for patrons, with image tools alongside the usual databases.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Cite what you found and how.</small></p>
    </main>
  );
}
