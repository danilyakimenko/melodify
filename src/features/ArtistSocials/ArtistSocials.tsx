import { FaInstagram, FaSoundcloud, FaTwitter, FaYoutube } from 'react-icons/fa'
import { Globe } from 'lucide-react'

interface Props {
  socials: {
    name: string;
    url: string;
  }[]
}

export const ArtistSocials = ({ socials }: Props) => {
  return (
    <div className="mt-2 flex flex-wrap gap-3">
      {socials.map((social) => {
        const icon = (() => {
          switch (social.name.toLowerCase()) {
            case 'x':
            case 'twitter':
              return <FaTwitter size={18} />
            case 'instagram':
              return <FaInstagram size={18} />
            case 'youtube':
              return <FaYoutube size={18} />
            case 'soundcloud':
              return <FaSoundcloud size={18} />
            default:
              return <Globe size={18} />
          }
        })()

        return (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            title={social.name}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            {icon}
          </a>
        )
      })}
    </div>
  )
}