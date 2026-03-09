type IBoxes = {
    id: string;
    isStartingPoint: boolean; // representing if box is starting point ...
    isStop: boolean; // representing if box is stop point ...
    teritory: "BLUE" | "RED" | "GREEN" | "YELLOW",
    next: string;
}

const greenLane = [
    [{}, {}, {}, {}, {}, {}],
    [{}, {}, {}, {}, {}, {}],
    [{}, {}, {}, {}, {}, {}],
]

const yellowLane = [
    [{}, {}, {}],
    [{}, {}, {}],
    [{}, {}, {}],
    [{}, {}, {}],
    [{}, {}, {}],
    [{}, {}, {}],
]

const blueLane = [
    [{}, {}, {}, {}, {}, {}],
    [{}, {}, {}, {}, {}, {}],
    [{}, {}, {}, {}, {}, {}],
]

// green , red , blue and yellow starting points indexes should be known 

const list = [
    {}, {}, {}, {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {},

    {}, {}, {}, {}, {}, {},
    {}, {}, {}, {}, {}, {},
    {}, {}, {}, {}, {}, {},

    {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {}, {}, {}, {},
    {}, {}, {}, {}, {}, {},
    {}, {}, {}, {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {},
    {}, {}, {}, {}, {}, {}, {}, {}, {}]