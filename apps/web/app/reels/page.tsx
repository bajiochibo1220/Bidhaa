export default function ReelsPage() {
  return (
    <section className="reels-page" aria-labelledby="reels-title">
      <h1 id="reels-title">Reels</h1>
      <div className="reel-placeholder" role="img" aria-label="Vertical reel placeholder">
        <p>Short vertical video feed</p>
        <small>No live media provider or reel upload adapter is configured.</small>
      </div>
    </section>
  );
}
