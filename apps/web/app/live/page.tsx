export default function LivePage() {
  return (
    <section className="live-page" aria-labelledby="live-title">
      <h1 id="live-title">Live</h1>
      <div className="live-placeholder" role="img" aria-label="Live stream placeholder">
        <strong>LIVE provider unavailable</strong>
        <p>RTMP/HLS streaming and live chat are not configured.</p>
      </div>
    </section>
  );
}
