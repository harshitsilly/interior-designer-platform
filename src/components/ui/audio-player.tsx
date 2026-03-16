type AudioPlayerProps = {
  src: string;
  className?: string;
};

export function AudioPlayer({ src, className }: AudioPlayerProps) {
  return <audio src={src} controls className={className ?? "w-full"} />;
}
