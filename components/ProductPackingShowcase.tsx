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
      <div className="w-full max-w-xs mx-auto flex items-center justify-center py-2">
        <Image
          src={options[0].src}
          alt={productName}
          width={280}
          height={280}
          className="object-contain w-full h-auto drop-shadow-md"
          priority
        />
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
      {options.map((opt) => (
        <div
          key={opt.label}
          className="group rounded-xl bg-[#FAFBF7] border border-[#E6ECD8] p-3 flex flex-col items-center justify-between hover:border-[#0C5402]/40 hover:shadow-sm transition-all"
        >
          <div className="w-full h-28 flex items-center justify-center mb-2">
            <Image
              src={opt.src}
              alt={`${productName} - ${opt.label}`}
              width={140}
              height={180}
              className="object-contain h-full w-auto group-hover:scale-105 transition-transform duration-300"
              priority
            />
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-[#0C5402] border border-[#C8DFC0]">
            {opt.label}
          </span>
        </div>
      ))}
    </div>
  );
}
