import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
    const [images, setImages] = useState([]);

    const loadImages = async () => {
        try {
            const response = await api.get("/images");

            setImages(response.data.images);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteImage = async (id) => {
        if (!confirm("Delete this image?")) {
            return;
        }

        try {
            await api.delete(`/images/${id}`);

            setImages(
                images.filter((image) => image.id !== id)
            );
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        loadImages();
    }, []);

    return (
        <div>
            <h1>My Images</h1>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(3, 1fr)",
                    gap: "20px",
                }}
            >
                {images.map((image) => (
                    <div key={image.id}>
                        <img
                            src={image.processed_url}
                            alt={image.original_name}
                            style={{
                                width: "100%",
                            }}
                        />

                        <p>
                            {image.original_name}
                        </p>

                        <p>
                            {image.width} × {image.height}
                        </p>

                        <button
                            onClick={() =>
                                deleteImage(image.id)
                            }
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}