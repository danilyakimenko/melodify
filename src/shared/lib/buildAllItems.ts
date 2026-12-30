import { AlbumTabItem, ArtistTabItem, LibraryItem, PlaylistTabItem } from '@/src/features/LibrarySidebar/ui/LibraryList/LibraryTabs'

export const buildAllItems = (
  albums: AlbumTabItem[],
  artists: ArtistTabItem[],
  playlists: PlaylistTabItem[],
) => {
  const otherPlaylists = playlists.filter((p) => !p.isLikedSongs)
  const items: LibraryItem[] = [
    ...albums.map((album) => ({ type: 'album' as const, data: album })),
    ...artists.map((artist) => ({ type: 'artist' as const, data: artist })),
    ...otherPlaylists.map((playlist) => ({ type: 'playlist' as const, data: playlist })),
  ]
  return items.sort((a, b) => {
    const nameA =
      a.type === 'album' ? a.data.title : a.type === 'artist' ? a.data.name : a.data.title
    const nameB =
      b.type === 'album' ? b.data.title : b.type === 'artist' ? b.data.name : b.data.title
    return nameA.localeCompare(nameB)
  })
}