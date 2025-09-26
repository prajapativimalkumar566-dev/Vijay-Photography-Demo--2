import { Camera } from "lucide-react";

const Logo = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/60 rounded-lg blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative bg-gradient-to-r from-primary to-primary/80 p-3 rounded-lg">
          <Camera className="w-6 h-6 text-primary-foreground" />
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-playfair font-bold text-xl text-foreground group-hover:text-primary transition-colors duration-300">
          Vijay
        </span>
        <span className="font-inter text-sm text-muted-foreground -mt-1 tracking-wider">
          PHOTOGRAPHY
        </span>
      </div>
    </div>
  );
};

export default Logo;