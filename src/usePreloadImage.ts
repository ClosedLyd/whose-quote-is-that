import { useEffect } from "react";

export const usePreloadImage = (url: string | undefined) => {
  useEffect(() => {
    if (!url) return;
    const image = new Image();
    image.src = url;
  }, [url]);
};
