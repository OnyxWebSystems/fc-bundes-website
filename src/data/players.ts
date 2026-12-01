import type { Player } from "@/types";

export const players: Player[] = [
  {
    id: "elvis-presley",
    name: "Elvis Presley",
    image: "/players/elvis-presley/whatsapp-image-2026-10-06-at-16-26-51-1-edited.webp",
    imageAlt: "Elvis Presley of FC Bundes on the pitch",
    imagePosition: "58% 30%",
  },
  {
    id: "wycliffe-ochieng",
    name: "Wycliffe Ochieng",
    image: "/players/wycliffe-ochieng/pic-2.webp",
    imageAlt: "Wycliffe Ochieng in the FC Bundes kit",
    imagePosition: "70% 24%",
  },
  {
    id: "paul-ochuoga",
    name: "Paul Ochuoga",
    image: "/players/paul-ochuoga/pic-3.webp",
    imageAlt: "Paul Ochuoga in the FC Bundes kit",
    imagePosition: "24% 18%",
  },
  {
    id: "daniel-odhiambo",
    name: "Daniel Odhiambo",
    image: "/players/daniel-odhiambo/pic.webp",
    imageAlt: "Daniel Odhiambo in the FC Bundes kit",
    imagePosition: "center 16%",
  },
  {
    id: "dwang-jackson",
    name: "Dwang Jackson",
    image: "/players/dwang-jackson/pic-1.webp",
    imageAlt: "Dwang Jackson in the FC Bundes kit",
    imagePosition: "center 14%",
  },
  {
    id: "evra-barongo",
    name: "Evra Barongo",
    image: "/players/evra-barongo/pic.webp",
    imageAlt: "Evra Barongo in the FC Bundes kit",
    imagePosition: "center 18%",
  },
  {
    id: "mukii-murugi",
    name: "Mukii Murugi",
    image: "/players/mukii-murugi/mukii.webp",
    imageAlt: "Mukii Murugi holding the ball in the FC Bundes kit",
    imagePosition: "center center",
  },
  {
    id: "telvin-dudical",
    name: "Telvin Dudical",
    image: "/players/telvin-dudical/telvin-2.webp",
    imageAlt: "Telvin Dudical running with the ball in the FC Bundes kit",
    imagePosition: "center center",
  },
  {
    id: "rowland-makati",
    name: "Rowland Makati",
    image: "/players/rowland-makati/row.webp",
    imageAlt: "Rowland Makati controlling the ball in the FC Bundes kit",
    imagePosition: "center center",
  },
  {
    id: "peter-njuguna",
    name: "Peter Njuguna",
    image: "/players/peter-njuguna/peter.webp",
    imageAlt: "Peter Njuguna running with the ball in the FC Bundes kit",
    imagePosition: "center center",
  },
  {
    id: "tony-baraza",
    name: "Tony Baraza",
    image: "/players/tony-baraza/tony.webp",
    imageAlt: "Tony Baraza running with the ball",
    imagePosition: "center center",
  },
  {
    id: "brian-mzee",
    name: "Brian Mzee",
    image: "/players/brian-mzee/brian.webp",
    imageAlt: "Brian Mzee striking the ball",
    imagePosition: "center center",
  },
  {
    id: "herit-mungai",
    name: "Herit Mungai",
    image: "/players/herit-mungai/herit.webp",
    imageAlt: "Herit Mungai on the pitch in the light green kit",
    imagePosition: "center center",
  },
];

export function getPlayer(id: string) {
  return players.find((player) => player.id === id);
}
