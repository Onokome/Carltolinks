import {
  ChevronDownIcon,
  HomeIcon,
  PencilSquareIcon,
  BellIcon,
  UserIcon,
  PhotoIcon,
  VideoCameraIcon,
  PaintBrushIcon,
  FolderIcon,
} from '@heroicons/react/24/solid'
import { Wand2Icon, ImagePlusIcon, HeadsetIcon } from 'lucide-react'

import Image from "next/image";
import KreaLogo from '@/assets/images/krea+logo.png'
import ThemeToggle from './ToggleTheme';

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 md:px-8">
      <div className="flex gap-2 md:gap-4 items-center">
        <Image src={KreaLogo} alt="Krea AI Logo" width={50} height={25} />
        <div className="hidden sm:flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center">
            <UserIcon className="w-5 h-5 text-purple-600" />
          </div>
          <span className="hidden md:inline font-semibold text-primary-foreground">
            benevolentnimblebat
          </span>
          <ChevronDownIcon className="w-5 h-5 text-primary-foreground hidden md:inline" />
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-2 p-1 bg-card rounded-xl">
        <button className="p-3 rounded-xl bg-white-neutral shadow" aria-label="Go to Home">
          <HomeIcon className="w-5 h-5 text-primary" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white-neutral" aria-label="Go to Gallery">
          <PhotoIcon className="w-5 h-5 text-primary" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white-neutral" aria-label="Go to Videos">
          <VideoCameraIcon className="w-5 h-5 text-primary" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white-neutral" aria-label="Go to Wand">
          <Wand2Icon className="w-5 h-5 text-primary" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white-neutral"aria-label="Go to Edit">
          <PencilSquareIcon className="w-5 h-5 text-primary" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white-neutral" aria-label="Go to New Image">
          <PaintBrushIcon className="w-5 h-5 text-primary" />
        </button>
        <button className="p-3 rounded-xl hover:bg-white-neutral" aria-label="Go to New File">
          <FolderIcon className="w-5 h-5 text-primary" />
        </button>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button className="hidden md:flex bg-gray-100 p-2 rounded-xl text-black-neutral items-center gap-2 text-sm font-medium">
          <ImagePlusIcon className="w-5 h-5" />
          Gallery
        </button>
        <button className="hidden md:flex bg-gray-100 p-2 rounded-xl text-black-neutral items-center gap-2 text-sm font-medium">
          <HeadsetIcon className="w-5 h-5" />
          Support
        </button>
        <div className="bg-gray-50 w-9 h-9 rounded-full text-black-neutral flex items-center justify-center">
          <BellIcon className="w-6 h-6 text-gray-600" />
        </div>
        <ThemeToggle />
        <div className="w-8 h-8 bg-purple-200 rounded-full text-black-neutral flex items-center justify-center">
          <UserIcon className="w-5 h-5 text-purple-600" />
        </div>
      </div>
    </header>
  );
}
