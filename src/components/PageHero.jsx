export default function PageHero({ title, text, img, alt = '', children }) {
  return (
    <section className="page-hero">
      <div className={`wrap ${img ? 'split' : 'center'}`}>
        <div>
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
          {children}
        </div>
        {img && <img className="rounded" src={img} alt={alt} />}
      </div>
    </section>
  );
}
