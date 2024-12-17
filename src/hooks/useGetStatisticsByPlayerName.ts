import { useQuery } from '@tanstack/react-query';
import {getStatisticsByGameName} from "../services/getStatisticsByGameName.ts";

export const useStatisticsByPlayerName = (filterValue:string, filterByPlayerName: boolean) => {
    return useQuery({
        queryKey: ['statistics-player-name'],
        queryFn: () => getStatisticsByGameName(filterValue),
        enabled: filterByPlayerName,
    });
};
