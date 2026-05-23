export function MapSection() {
  return (
    <section className="h-[400px] lg:h-[500px] w-full bg-neutral-dark relative">
      {/* 
        In produzione: integrare Google Maps o Mapbox.
        Per ora placeholder con iframe OpenStreetMap.
      */}
      <iframe
        title="Posizione studio Archititti — Milano"
        src="https://www.openstreetmap.org/export/embed.html?bbox=9.17%2C45.46%2C9.20%2C45.48&layer=mapnik&marker=45.47%2C9.185"
        className="w-full h-full border-0 grayscale contrast-125"
        loading="lazy"
        allowFullScreen
      />
    </section>
  );
}
