import { Shuffle } from "lucide-react"

import { Button } from "@/components/ui/button"

type ShuffleButtonProps = {
  onShuffle: () => void
}

export function ShuffleButton({ onShuffle }: ShuffleButtonProps) {
  return (
    <Button
      className="theme-builder__shuffle"
      onClick={onShuffle}
      type="button"
      variant="outline"
    >
      <Shuffle />
      Shuffle theme
    </Button>
  )
}
