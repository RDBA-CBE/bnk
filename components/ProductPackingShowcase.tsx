import Image from "next/image";

type PackingOption = {
  label: string;
  src: string;
};

export default function ProductPackingShowcase({
  productName,
  fallbackImage,
  packingOptions,
}: {
  productName: string;
  fallbackImage: string;
  packingOptions?: PackingOption[];
}) {
  const options: PackingOption[] =
    packingOptions && packingOptions.length > 0
      ? packingOptions
      : [{ label: "Standard Pack", src: fallbackImage }];

  if (options.length === 1) {
    return (
      <div className="w-full max-w-sm mx-auto flex items-center justify-center py-2">
        <Image
          src={options[0].src}
          alt={productName}
          width={360}
          height={360}
          className="object-contain w-full h-auto drop-shadow-lg"
          priority
        />
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
      {options.map((opt) => (
        <div
          key={opt.label}
          className="group rounded-2xl bg-[#F8FAF5] border border-[#E6ECD8] p-3 flex flex-col items-center justify-between hover:bg-white hover:border-[#0C5402]/40 hover:shadow-md transition-all"
        >
          <div className="w-full h-64 sm:h-72 md:h-80 flex items-center justify-center mb-2">
            <Image
              src={opt.src}
              alt={`${productName} - ${opt.label}`}
              width={320}
              height={360}
              className="object-contain h-full w-full drop-shadow-md group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-white text-[#0C5402] border border-[#C8DFC0]">
            {opt.label}
          </span>
        </div>
      ))}
    </div>
  );
}
