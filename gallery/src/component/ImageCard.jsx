export default function ImageCard({ image, title, description, onClick }) {

    return (
        <div className="gallery-card" onClick={onClick}>

            <img src={image} alt={title} />

            <h3>{title}</h3>

            <p>{description}</p>

        </div>
    );
}