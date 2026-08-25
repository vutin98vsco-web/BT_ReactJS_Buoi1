function Item({ imageLabel, title, description }) {
  return (
    <article className="card h-100 text-center shadow-sm">
      <div className="card-placeholder" role="img" aria-label={imageLabel}>
        <span>{imageLabel}</span>
      </div>

      <div className="card-body d-flex flex-column align-items-center">
        <h2 className="card-title h4">{title}</h2>
        <p className="card-text">{description}</p>
        <a className="btn btn-primary mt-auto" href="#contact">
          Find Out More!
        </a>
      </div>
    </article>
  )
}

export default Item
