import { ImagePlus, Headset } from "lucide-react";

export default function Gallery() {
  return (
    <section className="w-full mt-8 mb-1 px-6 flex items-center justify-between">
      <h2 className="text-2xl font-bold">Gallery</h2>
      <div className="flex gap-1">
        <button className="bg-card text-primary p-2 rounded-xl flex items-center gap-2 text-sm font-medium">
          <ImagePlus className="w-5 h-5" />
          Legal
        </button>
        <button className="bg-card p-2 text-primary rounded-xl flex items-center gap-2 text-sm font-medium">
          <Headset className="w-5 h-5" />
          Pricing
        </button>
      </div>
    </section>
  );
}
