import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { portfolioPhotoPath } from "@/lib/portfolio-photos";

// Owner previews use authenticated downloads, including unpublished photos.
export default function OwnerPortfolioPhoto({ src, alt, className }: { src: string; alt: string; className: string }) {
  const path = portfolioPhotoPath(src);
  const [preview, setPreview] = useState<{ source: string; url: string } | null>(null);
  useEffect(() => {
    if (!path) return;
    let disposed = false;
    let objectUrl: string | undefined;
    void supabase.storage.from("portfolio-photos").download(path).then(({ data, error }) => {
      if (disposed || error || !data) return;
      objectUrl = URL.createObjectURL(data);
      setPreview({ source: src, url: objectUrl });
    });
    return () => { disposed = true; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [path, src]);
  const display = path ? (preview?.source === src ? preview.url : undefined) : src;
  return <img src={display} alt={alt} className={className} />;
}