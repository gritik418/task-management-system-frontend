import { Box } from "lucide-react";

export function Logo({
  className,
  size = 40,
  isHorizontal = false,
  showText = false,
  textSize = 32,
}: {
  className?: string;
  size?: number;
  isHorizontal?: boolean;
  showText?: boolean;
  textSize?: number;
}) {
  return (
    <div
      className={`relative flex items-center justify-center ${isHorizontal ? "flex-row" : "flex-col"} ${className}`}
    >
      <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg animate-pulse" />
      <div className="relative bg-primary h-full w-full rounded-xl p-2 shadow-xl shadow-primary/40 transition-transform duration-500">
        <Box className="w-full h-full text-white" size={size} />
      </div>

      {showText ? (
        <div className={isHorizontal ? "ml-2" : "mt-2"}>
          <p
            className="font-bold text-white"
            style={{
              fontSize: `${textSize}px`,
            }}
          >
            TMS
          </p>
        </div>
      ) : null}
    </div>
  );
}
