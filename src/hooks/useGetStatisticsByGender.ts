import { useQuery } from '@tanstack/react-query';
import {getStatisticsByGender} from "../services/getStatisticsByGender.ts";

export const useStatisticsByGender = (filterValue:string, filterByGender: boolean) => {
    return useQuery({
        queryKey: ['statistics-gender'],
        queryFn: () => getStatisticsByGender(filterValue),
        enabled: filterByGender,
    });
};
