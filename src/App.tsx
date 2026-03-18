import { useEffect, useState } from "react";
import "./App.css";

const imageUrls = [
  // Nature & Landscape
  "https://picsum.photos/id/10/400/400",
  "https://picsum.photos/id/11/400/400",
  "https://picsum.photos/id/12/400/400",
  "https://picsum.photos/id/13/400/400",
  "https://picsum.photos/id/14/400/400",
  "https://picsum.photos/id/15/400/400",
  "https://picsum.photos/id/16/400/400",
  "https://picsum.photos/id/17/400/400",
  "https://picsum.photos/id/18/400/400",
  "https://picsum.photos/id/19/400/400",

  // Architecture & City
  "https://picsum.photos/id/20/400/400",
  "https://picsum.photos/id/21/400/400",
  "https://picsum.photos/id/22/400/400",
  "https://picsum.photos/id/23/400/400",
  "https://picsum.photos/id/24/400/400",
  "https://picsum.photos/id/25/400/400",
  "https://picsum.photos/id/26/400/400",
  "https://picsum.photos/id/27/400/400",
  "https://picsum.photos/id/28/400/400",
  "https://picsum.photos/id/29/400/400",

  // Animals & Food
  "https://picsum.photos/id/30/400/400",
  "https://picsum.photos/id/31/400/400",
  "https://picsum.photos/id/32/400/400",
  "https://picsum.photos/id/33/400/400",
  "https://picsum.photos/id/34/400/400",
  "https://picsum.photos/id/35/400/400",
  "https://picsum.photos/id/36/400/400",
  "https://picsum.photos/id/37/400/400",
  "https://picsum.photos/id/38/400/400",
  "https://picsum.photos/id/39/400/400",

  // People & Travel
  "https://picsum.photos/id/40/400/400",
  "https://picsum.photos/id/41/400/400",
  "https://picsum.photos/id/42/400/400",
  "https://picsum.photos/id/43/400/400",
  "https://picsum.photos/id/44/400/400",
  "https://picsum.photos/id/45/400/400",
  "https://picsum.photos/id/46/400/400",
  "https://picsum.photos/id/47/400/400",
  "https://picsum.photos/id/48/400/400",
  "https://picsum.photos/id/49/400/400",

  // Abstract & Tech
  "https://picsum.photos/id/50/400/400",
  "https://picsum.photos/id/51/400/400",
  "https://picsum.photos/id/52/400/400",
  "https://picsum.photos/id/53/400/400",
  "https://picsum.photos/id/54/400/400",
  "https://picsum.photos/id/55/400/400",
  "https://picsum.photos/id/56/400/400",
  "https://picsum.photos/id/57/400/400",
  "https://picsum.photos/id/58/400/400",
  "https://picsum.photos/id/59/400/400"
];

const themes = ["dark", "neon", "pastel", "sunset", "cyber"];
const shapes = ["rounded", "circle", "blob", "glass"];

function shuffle(array: string[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function randomItem(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

type ImageData = {
  url: string;
  top: number;
  left: number;
  delay: number;
};

function generateImages(): ImageData[] {
  return shuffle(imageUrls).slice(0, 25).map((url) => ({
    url,
    top: Math.random() * 85,
    left: Math.random() * 85,
    delay: Math.random() * 2,
  }));
}

function App() {
  const [images, setImages] = useState<ImageData[]>([]);
  const [theme, setTheme] = useState(randomItem(themes));
  const [shape, setShape] = useState(randomItem(shapes));

  useEffect(() => {
    setImages(generateImages());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTheme(randomItem(themes));
      setShape(randomItem(shapes));
      setImages(generateImages());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`container ${theme}`}>
      {images.map((img, index) => (
        <img
          key={index}
          src={img.url}
          className={`floating-image ${shape}`}
          style={{
            top: `${img.top}%`,
            left: `${img.left}%`,
            animationDelay: `${img.delay}s`,
          }}
          alt=""
        />
      ))}
    </div>
  );
}

export default App;