import React, { useRef, useState, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import imgList from "../assets/galleryData";

export default function Gallery() {
  const book = useRef(null);
  const [page, setPage] = useState(0);

  const onPage = (e) => {
    setPage(e.data);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!book.current) return;
      if (e.key === "ArrowRight") book.current.pageFlip().flipNext();
      else if (e.key === "ArrowLeft") book.current.pageFlip().flipPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const next = () => {
    if (book.current) book.current.pageFlip().flipNext();
  };

  const prev = () => {
    if (book.current) book.current.pageFlip().flipPrev();
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "340px",
        margin: "50px auto",
        boxShadow: "0 0 30px rgba(0,0,0,0.2)",
        borderRadius: "20px",
        overflow: "hidden",
      }}
    >
      <HTMLFlipBook
        width={340}
        height={480}
        showCover={true}
        mobileScrollSupport={true}
        style={{ borderRadius: "20px" }}
      >
        {/* Başlanğıc səhifəsi */}
        <div
          style={{
            background: "linear-gradient(#fff8e7, #f9d5d5)",
            fontFamily: "'Dancing Script', cursive",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#6e2c00",
            padding: "30px",
          }}
        >
          <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
            Sevgi Albomumuz
          </h1>
          <p style={{ fontSize: "18px", textAlign: "center" }}>
            Bu səhifələrdə bizim ən dəyərli anlarımız yaşayır...
          </p>
        </div>

        {/* Şəkilli səhifələr */}
        {imgList.map(({ src, title, description }, index) => (
          <div
            key={index}
            style={{
              background: "#fffaf0",
              border: "4px solid #d1a37f",
              borderRadius: "12px",
              padding: "20px",
              fontFamily: "'Playfair Display', serif",
              color: "#4a2c2a",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={src}
              alt={title}
              style={{
                width: "80%",
                height: "60%",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "15px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              }}
              draggable={false}
            />
            <h2 style={{ fontSize: "20px", marginBottom: "10px" }}>{title}</h2>
            <p style={{ fontSize: "14px", textAlign: "center" }}>
              {description}
            </p>
          </div>
        ))}

        {/* Son səhifə */}
        <div
          style={{
            background: "linear-gradient(#f9d5d5, #fff8e7)",
            fontFamily: "'Dancing Script', cursive",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#6e2c00",
            padding: "30px",
          }}
        >
          <h1 style={{ fontSize: "28px", marginBottom: "10px" }}>
            Son deyil...
          </h1>
          <p style={{ fontSize: "18px", textAlign: "center" }}>
            Bu albom yalnız başlanğıcdır. Səninlə hələ saysız gözəl anılar
            yazacağıq 💞
          </p>
        </div>
      </HTMLFlipBook>
    </div>
  );
}
