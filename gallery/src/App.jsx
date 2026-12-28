import { useState } from "react";
import "./App.css";
import ImageCard from "./component/ImageCard";
import img1 from "./assets/img1.jpg";
import img2 from "./assets/img2.jpg";
import img3 from "./assets/img3.jpg";
import img4 from "./assets/img4.jpg";
import img5 from "./assets/img5.jpg";
import img6 from "./assets/img6.jpg";
import img7 from "./assets/img7.jpg";
import img8 from "./assets/img8.jpg";
import img9 from "./assets/img9.jpg";





function App() {

    const [selectedImage, setSelectedImage] = useState(null);

    const imageData = [
        {
            id: 1,
            title: "Mountain River",
            description: "A rushing river flowing through a mountain valley",
            image: img1
        },
        {
            id: 2,
            title: "Mountain Silhouette",
            description: "Mountain peaks beneath a soft pink sky",
            image: img2
        },
        {
            id: 3,
            title: "Forest Lake",
            description: "A turquoise lake surrounded by evergreen forest",
            image: img3
        },
        {
            id: 4,
            title: "Rocky Peaks",
            description: "Rugged mountain peaks rising above the clouds",
            image: img4
        },
        {
            id: 5,
            title: "Ocean Sunset",
            description: "Golden sunset light over the ocean",
            image: img5
        },
        {
            id: 6,
            title: "Snowy Mountains",
            description: "Snow-covered mountains framed by winter trees",
            image: img6
        },
        {
            id: 7,
            title: "Wildflowers",
            description: "Delicate purple flowers among green leaves",
            image: img7
        },
        {
            id: 8,
            title: "Sunset Beach",
            description: "A tropical beach beneath a pastel evening sky",
            image: img8
        },
        {
            id: 9,
            title: "Blue Ocean",
            description: "Sunlight sparkling across deep blue water",
            image: img9
        }
    ];

    return (
        <div className="gallery">

            <h1>My Image Gallery</h1>

            <div className="gallery-container">

                {imageData.map((item) => (

                    <ImageCard
                        key={item.id}
                        image={item.image}
                        title={item.title}
                        description={item.description}
                        onClick={() => setSelectedImage(item)}
                    />

                ))}

            </div>


            {/* Image Popup */}

            {selectedImage && (

                <div
                    className="modal"
                    onClick={() => setSelectedImage(null)}
                >

                    <div
                        className="modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="close-btn"
                            onClick={() => setSelectedImage(null)}
                        >
                            ×
                        </button>

                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                        />

                        <h2>{selectedImage.title}</h2>

                        <p>{selectedImage.description}</p>

                    </div>

                </div>

            )}

        </div>
    );
}

export default App;