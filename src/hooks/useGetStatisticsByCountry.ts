import { useQuery } from '@tanstack/react-query';
import {getStatisticsByCountry} from "../services/getStatisticsByCountry.ts";

export const useStatisticsByCountry = (filterValue:string, filterByCountry: boolean) => {
    return useQuery({
        queryKey: ['statistics-country'],
        queryFn: () => getStatisticsByCountry(filterValue),
        enabled: filterByCountry,
    });
};
