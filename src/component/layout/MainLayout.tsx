import type { ReactNode } from "react";

type MainLayoutProps = {
  children: ReactNode;
};

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <div
      className="
        mx-auto grid w-full max-w-[1440px]
        grid-cols-1 gap-4 px-3
        md:grid-cols-[64px_minmax(0,1fr)] md:px-5
        lg:grid-cols-[200px_minmax(0,1fr)_280px]
        lg:gap-6
        xl:grid-cols-[220px_minmax(0,1fr)_300px]
        xl:gap-8 xl:px-8
      "
    >
      {children}
    </div>
  );
}