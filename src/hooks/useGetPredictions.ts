import { useQuery } from '@tanstack/react-query';
import {getPredictionsGivenSomeFilters} from "../services/getPredictionsGivenSomeFilters.ts";

export const useGetPredictions = (filterParams:Record<string, string>) => {
    return useQuery({
        queryKey: ['predictions', filterParams],
        queryFn: () => getPredictionsGivenSomeFilters(filterParams),
        enabled: true,
    });
};
