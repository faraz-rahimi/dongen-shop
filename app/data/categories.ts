export type CategoryId =
  | "keychain"
  | "earrings"
  | "necklace"
  | "phone-charm"
  | "bracelet";

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
};

export const categories: Category[] = [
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
];
