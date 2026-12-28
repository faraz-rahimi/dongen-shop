export const categories = [
  {
    id: "keychain",
    name: "آویز کلید",
    description: "برای کلیدها و کیف",
  },
  {
    id: "earrings",
    name: "گوشواره",
    description: "درخشش روزمره",
  },
  {
    id: "necklace",
    name: "گردنبند",
    description: "ظریف و خاص",
  },
  {
    id: "phone-charm",
    name: "آویز موبایل",
    description: "همراه همیشگی",
  },
  {
    id: "bracelet",
    name: "دستبند",
    description: "لطیف و کیوت",
  },
] as const satisfies readonly {
  id: string;
  name: string;
  description: string;
}[];

export type Category = (typeof categories)[number];
export type CategoryId = Category["id"];
