import { vlogs } from "@/data/vlogs";
import VlogCard from "@/components/VlogCard";

const Index = () => {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="mb-2 text-3xl font-bold">Latest Vlogs</h1>
      <p className="mb-8 text-muted-foreground">Explore travel, food, tech, and lifestyle content</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vlogs.map((vlog) => (
          <VlogCard key={vlog.id} vlog={vlog} />
        ))}
      </div>
    </main>
  );
};

export default Index;
