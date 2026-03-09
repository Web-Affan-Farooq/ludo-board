import { create } from "zustand";

type UseDice = {
    dice: number;
    rollDice: () => void;
}
const rollDice = () => {
    return Math.floor(Math.random() * 6 + 1);
}

export const useDice = create<UseDice>()((set) => ({
    dice: 6,
    rollDice: () => set({ dice: rollDice() })
}))