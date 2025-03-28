import { ReactNode } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign'
import Fontisto from 'react-native-vector-icons/Fontisto'
import Icon from 'react-native-vector-icons/FontAwesome';

export interface IExpenseItem {
    id: number;
    name: string;
    icon: ReactNode;
}

export const DAILY_EXPENSE: IExpenseItem[] = [
    {
        id: 1,
        name: "Shopping",
        icon: <AntDesign name="shoppingcart" size={30} color={"#000000"} />
    },
    {
        id: 2,
        name: "Transport",
        icon: <AntDesign name="car" size={30} color={"#000000"} />
    },
    {
        id: 3,
        name: "Dagligvarer",
        icon: <AntDesign name="apple1" size={30} color={"#000000"} />
    },
]


export const UPCOMING_EXPENSE: IExpenseItem[] = [
    {
        id: 1,
        name: "Spotiy",
        icon: <Fontisto name="spotify" size={30} color={"#000000"} />
    },
    {
        id: 2,
        name: "Netflix",
        icon: <Fontisto name="netflix" size={30} color={"#000000"} />
    },
    {
        id: 3,
        name: "Gym Membership",
        icon: <Fontisto name="heartbeat" size={30} color={"#000000"} />
    },
    
]