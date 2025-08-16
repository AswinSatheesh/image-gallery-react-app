import React, { useEffect, useState } from "react";
import "./Gallery.css";
import logo from "../assets/logo192.png";
export default function Gallery() {
  const [images, setImages] = useState([]);
  useEffect(() => {
    const fetchDetails = () => {
      const data = [
        {
          id: 1,
          url: "https://picsum.photos/id/1/300/200",
          title: "Image 1",
        },
        {
          id: 2,
          url: "https://picsum.photos/id/2/300/200",
          title: "Image 2",
        },
        {
          id: 3,
          url: "https://picsum.photos/id/3/300/200",
          title: "Image 3",
        },
        {
          id: 4,
          url: "https://picsum.photos/id/4/300/200",
          title: "Image 4",
        },
        {
          id: 5,
          url: "https://picsum.photos/id/5/300/200",
          title: "Image 5",
        },
        {
          id: 6,
          url: "https://picsum.photos/id/6/300/200",
          title: "Image 6",
        },
        {
          id: 7,
          url: "https://picsum.photos/id/7/300/200",
          title: "Image 7",
        },
        {
          id: 8,
          url: "https://picsum.photos/id/8/300/200",
          title: "Image 8",
        },
      ];
      setImages(data);
    };
    fetchDetails();
    console.log(images);
  }, []);

  const handleDelete = (id) => {
    setImages(images.filter((data) => data.id !== id));
  };

  return (
    <div>
      <h1 className="title">Image Gallery App</h1>
      {images.length > 0 ? (
        <div className="image-grid">
          {images.map((image) => (
            <div className="image-card">
              <img src={image.url} alt="" />
              <div className="image-details" key={image.id}>
                <h3>{image.title}</h3>
                <button onClick={() => handleDelete(image.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-img">
          <p>No Remaining Images</p>
        </div>
      )}
    </div>
  );
}
