import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import type { Vlog } from "@/data/vlogs";

const VlogCard = ({ vlog }: { vlog: Vlog }) => {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <AspectRatio ratio={16 / 9}>
        <img
          src={vlog.thumbnail}
          alt={vlog.title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </AspectRatio>
      <CardHeader>
        <CardTitle className="text-lg">{vlog.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{vlog.description}</p>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link to={`/vlog/${vlog.id}`}>Watch Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default VlogCard;
