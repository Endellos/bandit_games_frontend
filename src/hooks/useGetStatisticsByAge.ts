import { useQuery } from '@tanstack/react-query';
import {getStatisticsByAge} from "../services/getStatisticsByAge.ts";

export const useStatisticsByAge = (age:number, filterByAge: boolean) => {
    return useQuery({
        queryKey: ['statistics-age'],
        queryFn: () => getStatisticsByAge(age),
        enabled: filterByAge,
    });
};
