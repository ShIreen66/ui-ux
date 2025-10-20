import React, { useState, useEffect } from 'react';

const defaultImages = [
  { id: 1, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 1' },
  { id: 2, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 2' },
  { id: 3, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 3' },
  { id: 4, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 4' },
  { id: 5, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 5' },
  { id: 6, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 6' },
  { id: 7, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 7' },
  { id: 8, url: 'https://plus.unsplash.com/premium_photo-1760630364522-b8106a73266c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687', alt: 'Default Image 8' },
];

const Gallery = () => {
  const [images, setImages] = useState(defaultImages);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await fetch(
          'https://api.unsplash.com/photos?per_page=12&client_id=YOUR_ACCESS_KEY'
        );
        const data = await response.json();

        if (Array.isArray(data)) {
          setImages(data.map(img => ({
            id: img.id,
            url: img.urls.small,
            alt: img.alt_description || 'Unsplash Image',
          })));
        } else if (Array.isArray(data.results)) {
          setImages(data.results.map(img => ({
            id: img.id,
            url: img.urls.small,
            alt: img.alt_description || 'Unsplash Image',
          })));
        } else {
          setImages(defaultImages);
        }
      } catch (error) {
        console.error("Error fetching images:", error);
        setImages(defaultImages);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  if (loading) return <div className="text-center py-5">Loading...</div>;

  return (
    <div className="row g-3">
      {images.map((image) => (
        <div key={image.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
          <div className="position-relative">
            <img src={image.url} alt={image.alt} className="img-fluid rounded shadow-sm" style={{height: '16rem', objectFit: 'cover', width: '100%'}} />
            <div className="position-absolute bottom-0 start-0 w-100 p-2 text-white small" style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.6), transparent)'}}>
              {image.alt}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Gallery;
