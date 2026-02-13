import { useParams, Link } from "react-router-dom";
import { vlogs } from "@/data/vlogs";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ArrowLeft } from "lucide-react";

const VlogDetails = () => {
  const { id } = useParams<{ id: string }>();
  const vlog = vlogs.find((v) => v.id === id);

  if (!vlog) {
    return (
      <main className="container mx-auto px-4 py-16 text-center">
        <h1 className="mb-4 text-2xl font-bold">Vlog not found</h1>
        <Button asChild variant="outline">
          <Link to="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="container mx-auto max-w-3xl px-4 py-8">
      <Button asChild variant="ghost" className="mb-6">
        <Link to="/">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Link>
      </Button>
      <h1 className="mb-4 text-3xl font-bold">{vlog.title}</h1>
      <div className="mb-6 overflow-hidden rounded-lg border">
        <AspectRatio ratio={16 / 9}>
          <img
            src={vlog.thumbnail}
            alt={vlog.title}
            className="h-full w-full object-cover"
          />
        </AspectRatio>
      </div>
      <p className="text-lg leading-relaxed text-muted-foreground">{vlog.fullDescription}</p>
    </main>
  );
};

export default VlogDetails;
