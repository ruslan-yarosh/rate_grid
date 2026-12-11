import Image from "next/image";
import logo from "../../public/episoderank_logo.svg"
import logo_dark from "../../public/episoderank_logo_dark.svg"
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggler";

export const Header = () => {
  return (
    <header className="py-2 bg-surface shadow-(--shadow-custom)">
      <div className="container flex items-center justify-between">
        <Link href='/' className="inline-block">
          <Image
            src={logo}
            width={250}
            height={54}
            className="dark:hidden"
            style={{ width: "auto", height: "54px" }}
            alt="EpisodeRank - know what's worth the watch"
          />

          <Image
            src={logo_dark}
            width={250}
            height={54}
            className="hidden dark:block"
            style={{ width: "auto", height: "54px" }}
            alt="EpisodeRank - know what's worth the watch"
          />
        </Link>

        <ThemeToggle />
      </div>
    </header>
  )
}