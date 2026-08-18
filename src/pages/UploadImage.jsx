import { useState } from "react";
import api from "../api/axios";

export default function UploadImage() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];

        if (!selectedFile) {
            return;
        }

        setFile(selectedFile);

        setPreview(
            URL.createObjectURL(selectedFile)
        );
    };

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setMessage("Please select an image");
            return;
        }

        const formData = new FormData();

        formData.append("image", file);

        setLoading(true);
        setMessage("");

        try {
            const response = await api.post(
                "/images",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            setMessage(response.data.message);

            setFile(null);
            setPreview(null);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Upload failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>Upload Image</h1>

            <form onSubmit={handleUpload}>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                />

                {preview && (
                    <div>
                        <h3>Preview</h3>

                        <img
                            src={preview}
                            alt="Preview"
                            width="400"
                        />
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? "Processing..."
                        : "Upload Image"}
                </button>
            </form>

            {message && <p>{message}</p>}
        </div>
    );
}