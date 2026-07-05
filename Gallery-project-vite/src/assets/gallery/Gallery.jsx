import { useEffect } from "react";
import { useState } from "react";
import Card from "../Card/Card";
import CustomButton from "../CustomButton/CustomButton";
import styles from "./gallery.module.scss";

const Gallery = () => {
  const [imagePerPage, setImagePerPage] = useState(12);
  const [images, setImages] = useState([]);
  const [pageLoad, setPageLoad] = useState(true);
  useEffect(() => {
    const API_KEY = "9xlr-x58RaomeDlmOMr6DpTiyBMzAmA233O7NgA7RJo";

    const getLaptopPhotos = async () => {
      const url = `https://api.unsplash.com/search/photos?query=laptop&per_page=${imagePerPage}`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Client-ID ${API_KEY}`,
        },
      });

      const data = await response.json();
      setImages(data.results);
      setPageLoad(false);
      console.log(data.results);
    };

    getLaptopPhotos();
  }, [imagePerPage]);

  const handleClick = () => {
    setImagePerPage((prev) => prev + 12);
  };

  return (
    <>
      {pageLoad ? (
        <h3>loading...</h3>
      ) : (
        <div className={styles.galleryWrapper}>
          {images.map((image) => (
            <Card url={image.urls.full} key={image.id} />
          ))}
          <CustomButton lable="show more" onClick={handleClick} />
        </div>
      )}
    </>
  );
};

export default Gallery;
