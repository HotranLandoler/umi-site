import { Link } from '@tanstack/react-router';
import icon from '@/assets/icon.svg';

export function Logo() {
  return (
    <Link className="flex items-center gap-2" to="/">
      <div className="max-w-8">
        <img
          className="w-full rounded-full"
          src={icon}
          alt="UMi游研社Logo，黑色的背景上有小熊星座的六颗白星"
        />
      </div>

      <p className="font-bold">UMi游研社</p>
    </Link>
  );
}
